/* PageTrade.tsx */
import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../../components/common/navbar';
import { DeckBuilderHTML } from './TradeHTML';
import { supabase } from '../../lib/supabaseClient';
import { Notifications } from '../../components/panel/notifications';
import { ChatComponent } from '../../components/chat_global/chat_component';

interface Card {
  id: string;
  name: string;
  image_url: string;
  type?: string;
  rarity?: string;
  local_set?: string;
  hp?: number;
  stage?: string;
  category?: string;
  effect?: string;
  attacks?: any[];
  abilities?: any[];
}

interface TradeOffer {
  id: string;
  owner_name: string;
  looking_for_text: string;
  created_at: string;
  owner_id: string;
  offering_card_id: string;
  status?: string;
  profiles?: {
    username: string;
    avatar_url: string;
    user_whitelist?: {
      list: Card[];
    } | null;
  };
}

const BACKGROUND_FILES = [
  { id: 'bg1', fileName: 'fondo1.png', displayName: 'Background 1' },
  { id: 'bg2', fileName: 'fondo2.png', displayName: 'Background 2' },
  { id: 'bg3', fileName: 'fondo3.jpg', displayName: 'Background 3' },
  { id: 'bg4', fileName: 'fondo4.jpg', displayName: 'Background 4' },
  { id: 'bg5', fileName: 'fondo5.jpg', displayName: 'Background 5' },
];

const BG_STORAGE_KEY = 'deckbuilder-pref-bg';

export default function PageTrade() {
  const [userId, setUserId] = useState<string>("");
  const [cards, setCards] = useState<Card[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  // ESTADOS PARA TRADES
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [tradeOffers, setTradeOffers] = useState<TradeOffer[]>([]);
  const [isWhitelisted, setIsWhitelisted] = useState(false);

  // ESTADO PARA EL CHAT
  const [showChat, setShowChat] = useState(false);
  const [chatTargetUser, setChatTargetUser] = useState<any>(null);

  // ESTADOS MODAL POST OFFER
  const [showPostModal, setShowPostModal] = useState(false);
  const [modalSearch, setModalSearch] = useState('');
  const [modalFilteredCards, setModalFilteredCards] = useState<Card[]>([]);
  const [offerSelectedCard, setOfferSelectedCard] = useState<Card | null>(null);
  const [lookingForText, setLookingForText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [filters, setFilters] = useState({
    category: '',
    stage: '',
    type: '',
    set: ''
  });

  const [currentBgFile, setCurrentBgFile] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const savedBg = localStorage.getItem(BG_STORAGE_KEY);
      return savedBg || 'fondo4.jpg';
    }
    return 'fondo4.jpg';
  });

  const [showConfig, setShowConfig] = useState(false);
  const configRef = useRef<HTMLDivElement>(null);
  const bgPath = '../../public-images/ui/backgrounds/';

  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) setUserId(session.user.id);
      fetchFilteredCards();
    };
    init();

    const handleClickOutside = (e: MouseEvent) => {
      if (configRef.current && !configRef.current.contains(e.target as Node)) {
        setShowConfig(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchFilteredCards();
    }, 400);
    return () => clearTimeout(delayDebounce);
  }, [searchTerm, filters]);

  useEffect(() => {
    setTradeOffers([]);
    if (selectedCardId) {
      fetchTradeOffers(selectedCardId);
      checkWhitelist(selectedCardId);
    } else {
      setIsWhitelisted(false);
    }
  }, [selectedCardId]);

  useEffect(() => {
    const fetchModalCards = async () => {
      if (modalSearch.length < 2) {
        setModalFilteredCards([]);
        return;
      }
      const { data } = await supabase.from('cards_library')
        .select('*')
        .ilike('name', `%${modalSearch}%`)
        .limit(10);
      setModalFilteredCards(data || []);
    };
    const timer = setTimeout(fetchModalCards, 300);
    return () => clearTimeout(timer);
  }, [modalSearch]);

  const fetchFilteredCards = async () => {
    try {
      let query = supabase.from('cards_library').select('*');
      if (searchTerm) query = query.ilike('name', `%${searchTerm}%`);
      if (filters.category) query = query.eq('category', filters.category);
      if (filters.stage) query = query.eq('stage', filters.stage);
      if (filters.type) query = query.eq('type', filters.type);
      if (filters.set) query = query.eq('local_set', filters.set);

      const { data } = await query.order('name', { ascending: true }).limit(100);
      if (data) setCards(data as Card[]);
    } catch (err) {
      console.error("Error fetching cards:", err);
    }
  };

  const fetchTradeOffers = async (cardId: string) => {
    try {
      const { data } = await supabase
        .from('trades')
        .select('*, profiles:owner_id (username, avatar_url, user_whitelist(list))')
        .eq('offering_card_id', cardId)
        // 👇 FILTRO CRUCIAL: Solo traer ofertas activas (Abiertas o En revisión)
        // En cuanto el estado pasa a 'completed' o cualquier otro, desaparece de aquí automáticamente
        .in('status', ['open', 'pending'])
        .order('created_at', { ascending: false });

      const formattedTrades = (data || []).map((trade: any) => {
        let profileWhitelist = null;
        if (trade.profiles?.user_whitelist) {
          const whitelistArray = trade.profiles.user_whitelist;
          const whitelistData = Array.isArray(whitelistArray) && whitelistArray.length > 0
            ? whitelistArray[0]
            : whitelistArray;

          if (whitelistData && whitelistData.list) {
            profileWhitelist = { list: whitelistData.list };
          }
        }
        return {
          ...trade,
          profiles: trade.profiles ? {
            ...trade.profiles,
            user_whitelist: profileWhitelist || { list: [] }
          } : undefined
        };
      });

      setTradeOffers(formattedTrades);
    } catch (err) {
      console.error("Error fetching trades:", err);
    }
  };

  const checkWhitelist = async (cardId: string) => {
    if (!userId) return;
    try {
      const { data } = await supabase
        .from('user_whitelist')
        .select('list')
        .eq('user_id', userId)
        .maybeSingle();

      if (data && Array.isArray(data.list)) {
        const found = data.list.some((c: any) => c.id === cardId);
        setIsWhitelisted(found);
      } else {
        setIsWhitelisted(false);
      }
    } catch (err) {
      console.error("Error checking whitelist:", err);
    }
  };

  const toggleWhitelist = async () => {
    if (!userId || !selectedCardId) return;
    try {
      const { data } = await supabase
        .from('user_whitelist')
        .select('list')
        .eq('user_id', userId)
        .maybeSingle();

      let currentList: any[] = data && Array.isArray(data.list) ? data.list : [];
      const cardToToggle = cards.find(c => c.id === selectedCardId);

      if (isWhitelisted) {
        currentList = currentList.filter((c: any) => c.id !== selectedCardId);
      } else {
        if (cardToToggle && !currentList.some((c: any) => c.id === selectedCardId)) {
          currentList.push(cardToToggle);
        }
      }

      const { error } = await supabase
        .from('user_whitelist')
        .upsert(
          { user_id: userId, list: currentList },
          { onConflict: 'user_id' }
        );

      if (!error) {
        setIsWhitelisted(!isWhitelisted);
        fetchTradeOffers(selectedCardId);
      }
    } catch (err) {
      console.error("Error toggling whitelist:", err);
    }
  };

  const handleNotificationClick = (relatedId: string) => {
    console.log("Notificación interactuada desde Marketplace. ID:", relatedId);
    setShowChat(true);
  };

  const handleSubmitOffer = async () => {
    if (!offerSelectedCard || !userId || !lookingForText) return;
    setIsSubmitting(true);
    try {
      const { data: profile } = await supabase.from('profiles').select('username').eq('id', userId).single();
      const { error } = await supabase.from('trades').insert({
        owner_id: userId,
        owner_name: profile?.username || 'Anonymous',
        offering_card_id: offerSelectedCard.id,
        looking_for_text: lookingForText,
      });

      if (!error) {
        setShowPostModal(false);
        setOfferSelectedCard(null);
        setLookingForText('');
        setModalSearch('');
        if (selectedCardId === offerSelectedCard.id) fetchTradeOffers(selectedCardId);
      }
    } catch (err) {
      console.error("Error submitting trade:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- CENTRALIZADO Y CORREGIDO DE TRADES ---
  const updateTradeStatus = async (tradeId: string, newStatus: 'open' | 'pending' | 'accepted' | 'completed') => {
    try {
      // 1. Actualizamos el estado del trade
      const { error: updateError } = await supabase
        .from('trades')
        .update({ status: newStatus })
        .eq('id', tradeId);

      if (updateError) throw updateError;

      // 2. Obtenemos los datos frescos del trade para asegurar que tenemos el interested_id
      const { data: trade, error: fetchError } = await supabase
        .from('trades')
        .select('*')
        .eq('id', tradeId)
        .single();

      if (fetchError) throw fetchError;

      // 3. LÓGICA DE NOTIFICACIONES DIRIGIDAS AL OFERTANTE
      const interesadoId = trade.interested_id;

      if (interesadoId) {
        // Si el dueño presiona "Decline" (el estado vuelve a 'open')
        if (newStatus === 'open') {
          await supabase.from('notifications').insert({
            user_id: interesadoId,
            type: 'trade_rejected',
            // CORREGIDO: Usamos 'content' que sí existe en tu DB, y le concatenamos el tipo de alerta de forma visual
            content: `[RECHAZADA] Tu propuesta de intercambio con ${trade.owner_name} ha sido rechazada y la carta vuelve a estar disponible.`,
            related_id: tradeId,
            is_read: false
          });
        }
        // Si el dueño presiona "Accept" (el estado pasa a 'accepted')
        else if (newStatus === 'accepted') {
          await supabase.from('notifications').insert({
            user_id: interesadoId,
            type: 'trade_accepted',
            // CORREGIDO: Usamos 'content'
            content: `[ACEPTADA] ¡Buenas noticias! ${trade.owner_name} ha ACEPTADO tu propuesta de intercambio. Hablen por el chat para finalizarlo.`,
            related_id: tradeId,
            is_read: false
          });
        }
      }

      if (selectedCardId) {
        fetchTradeOffers(selectedCardId);
      }
    } catch (error) {
      console.error("Error al actualizar el estado del trade o enviar notificación:", error);
    }
  };

  // Escucha en Tiempo Real mediante Supabase Realtime
  useEffect(() => {
    const channel = supabase
      .channel('schema-db-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'trades'
        },
        (payload) => {
          console.log('Cambio detectado en tiempo real:', payload);
          if (selectedCardId) {
            fetchTradeOffers(selectedCardId);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [selectedCardId]);

  const handleOpenChat = async (offer: TradeOffer) => {
    if (!userId) return alert("Inicia sesión para proponer un intercambio");
    if (offer.owner_id === userId) return;

    try {
      const selectedCard = cards.find(c => c.id === offer.offering_card_id);
      const cardName = selectedCard ? selectedCard.name : "una carta";

      const { data: profile } = await supabase
        .from('profiles')
        .select('username')
        .eq('id', userId)
        .single();

      const senderName = profile?.username || "Un usuario";

      const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      const validRelatedId = uuidRegex.test(offer.id) ? offer.id : null;

      if (!validRelatedId) {
        console.warn(`Alerta: El ID de la oferta (${offer.id}) no es un UUID válido. Enviando como NULL.`);
      }

      // 🔥 SOLUCIÓN CRÍTICA: Guardamos en la tabla 'trades' quién es el usuario interesado 
      // antes de cambiar el estado a 'pending'
      const { error: tradeUpdateError } = await supabase
        .from('trades')
        .update({
          status: 'pending',
          interested_id: userId // 👈 Registramos al ofertante aquí
        })
        .eq('id', offer.id);

      if (tradeUpdateError) throw tradeUpdateError;

      // Enviamos la notificación inicial al dueño de la carta ("En revisión")
      const { error } = await supabase
        .from('notifications')
        .insert({
          user_id: offer.owner_id,
          type: 'trade_message',
          content: `¡Interés en tu oferta! ${senderName} quiere negociar por tu carta: ${cardName}. Estado: [En revisión]`,
          related_id: validRelatedId,
          is_read: false
        });

      if (error) {
        console.error("ERROR DE ESCRITURA EN TABLA NOTIFICATIONS:", error.message);
        alert(`Error al generar la notificación: ${error.message}`);
        return;
      }

      setChatTargetUser({
        id: offer.owner_id,
        username: offer.profiles?.username || offer.owner_name
      });
      setShowChat(true);

    } catch (err) {
      console.error("Error al procesar la interacción del intercambio:", err);
      setChatTargetUser({
        id: offer.owner_id,
        username: offer.profiles?.username || offer.owner_name
      });
      setShowChat(true);
    }
  };

  const handleBgChange = (fileName: string) => {
    setCurrentBgFile(fileName);
    localStorage.setItem(BG_STORAGE_KEY, fileName);
    setShowConfig(false);
  };

  const handleFilterChange = (filterType: string, value: string) => {
    setFilters(prev => ({ ...prev, [filterType]: value }));
  };

  const icons = { Folder: () => null, Edit: () => null, Copy: () => null, Trash: () => null };

  return (
    <div
      className="trade-main-container"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${bgPath}${currentBgFile})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        transition: 'background-image 0.3s ease'
      }}
    >
      <Navbar />

      <div className="config-background-wrapper" ref={configRef} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {userId && (
          <Notifications
            userId={userId}
            onNotificationClick={handleNotificationClick}
          />
        )}

        <button
          className="sd-action-btn chat-toggle-btn"
          onClick={() => {
            setChatTargetUser(null);
            setShowChat(!showChat);
          }}
          title="Chat"
          style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '20px', display: 'flex', alignItems: 'center' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        </button>

        <button
          className="sd-action-btn config-toggle-btn"
          onClick={() => setShowConfig(!showConfig)}
          title="Configurar Fondo"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
          </svg>
        </button>

        {showConfig && (
          <div className="config-dropdown-menu">
            <p className="menu-title">Select Background</p>
            {BACKGROUND_FILES.map((bg) => (
              <button
                key={bg.id}
                className={`menu-item-btn ${currentBgFile === bg.fileName ? 'active' : ''}`}
                onClick={() => handleBgChange(bg.fileName)}
              >
                <div className="bg-thumbnail" style={{ backgroundImage: `url(${bgPath}${bg.fileName})` }} />
                <span>{bg.displayName}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* --- MODAL POST OFFER --- */}
      <div style={{
        position: 'fixed', top: 0, left: showPostModal ? 0 : '-450px',
        width: '400px', height: '100%', background: '#111', zIndex: 2000,
        boxShadow: '5px 0 15px rgba(0,0,0,0.8)', transition: 'left 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        padding: '25px', display: 'flex', flexDirection: 'column', borderRight: '1px solid #333'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ color: '#fff', margin: 0, fontSize: '18px' }}>Post Trade Offer</h2>
          <button onClick={() => setShowPostModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', fontSize: '20px' }}>✕</button>
        </div>

        <label style={{ fontSize: '11px', color: '#888', marginBottom: '8px', display: 'block' }}>SEARCH CARD TO OFFER</label>
        <input
          type="text" placeholder="Pikachu, Mewtwo..."
          value={modalSearch} onChange={(e) => setModalSearch(e.target.value)}
          style={{ ...inlineStyles.searchInput, flex: 'none', marginBottom: '10px' }}
        />

        <div style={{ flex: 1, overflowY: 'auto', marginBottom: '15px', background: 'rgba(0,0,0,0.3)', borderRadius: '4px', padding: '5px' }}>
          {modalFilteredCards.map(card => (
            <div
              key={card.id}
              onClick={() => setOfferSelectedCard(card)}
              style={{
                display: 'flex', alignItems: 'center', gap: '10px', padding: '10px', cursor: 'pointer',
                borderRadius: '4px', marginBottom: '4px',
                background: offerSelectedCard?.id === card.id ? '#222' : 'transparent',
                border: offerSelectedCard?.id === card.id ? '1px solid #555' : '1px solid transparent'
              }}
            >
              <img src={card.image_url} alt="" style={{ width: '30px' }} />
              <span style={{ fontSize: '12px', color: '#fff' }}>{card.name}</span>
            </div>
          ))}
        </div>

        <label style={{ fontSize: '11px', color: '#888', marginBottom: '8px', display: 'block' }}> WHAT ARE YOU LOOKING FOR?</label>
        <textarea
          placeholder="I want Charizard ex, or any Art Rare card..."
          value={lookingForText} onChange={(e) => setLookingForText(e.target.value)}
          style={{
            width: '100%', height: '100px', background: '#222', color: '#fff', border: '1px solid #444',
            borderRadius: '4px', padding: '10px', fontSize: '12px', resize: 'none', marginBottom: '20px'
          }}
        />

        <button
          disabled={!offerSelectedCard || !lookingForText || isSubmitting}
          onClick={handleSubmitOffer}
          style={{
            ...inlineStyles.newTeamBtn, width: '100%', padding: '12px',
            backgroundColor: (offerSelectedCard && lookingForText) ? '#eee' : '#444',
            cursor: (offerSelectedCard && lookingForText) ? 'pointer' : 'default'
          }}
        >
          {isSubmitting ? 'Submitting...' : 'SUBMIT TRADE'}
        </button>
      </div>

      <div style={inlineStyles.root}>
        <DeckBuilderHTML
          currentFolderName="Trade Marketplace"
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filteredDecks={cards}
          selectedDeckId={selectedCardId}
          setSelectedDeckId={setSelectedCardId}
          deckGroups={tradeOffers}
          userId={userId}
          icons={icons}
          inlineStyles={inlineStyles}
          onFilterChange={handleFilterChange}
          handleDeleteDeck={() => { }}
          handleCreateDeck={() => setShowPostModal(true)}
          handleCopyDeck={() => { }}
          handleCreateFolder={() => { }}
          onBackToList={() => setSelectedCardId(null)}
          selectedGroup={isWhitelisted ? "whitelisted" : null}
          handleSelectGroup={toggleWhitelist}
          onChatClick={handleOpenChat}
          updateTradeStatus={updateTradeStatus}
        />
      </div>

      {userId && (
        <ChatComponent
          userId={userId}
          isOpen={showChat}
          onClose={() => setShowChat(false)}
          initialUser={chatTargetUser}
        />
      )}
    </div>
  );
}

const inlineStyles: Record<string, React.CSSProperties> = {
  root: { display: 'flex', width: '100%', height: 'calc(100vh - 50px)', fontFamily: 'Verdana, sans-serif', color: '#DDD', overflow: 'hidden' },
  mainContainer: { display: 'flex', width: '100%', height: '100%' },
  centerPanel: { width: '600px', height: '100%', background: 'transparent', borderLeft: '1px solid rgba(136,136,136,0.3)', padding: '10px', display: 'flex', flexDirection: 'column', zIndex: 1, overflowY: 'auto' },
  centerHeader: { marginBottom: '15px' },
  headerTop: { display: 'flex', gap: '8px' },
  newTeamBtn: { padding: '5px 10px', background: '#eee', borderRadius: '4px', color: '#000', border: '1px solid #888', fontWeight: 'bold', cursor: 'pointer' },
  searchInput: { flex: 1, padding: '5px', borderRadius: '3px', border: '1px solid #444', background: 'rgba(34,34,34,0.7)', color: '#fff' },
  teampane: { flex: 1, height: '100%', background: 'transparent', borderLeft: '1px solid rgba(68,68,68,0.3)' },
};