/* TradeHTML.tsx */
import React, { useState, useEffect } from 'react';
import './Trade.css';
import { supabase } from '../../lib/supabaseClient';

interface DeckBuilderHTMLProps {
  currentFolderName: string;
  searchTerm: string;
  setSearchTerm: (val: string) => void;
  filteredDecks: any[];
  selectedDeckId: string | null;
  setSelectedDeckId: (id: string | null) => void;
  handleDeleteDeck: (id: string) => void;
  handleCreateDeck: () => void;
  handleCopyDeck: (deck: any) => void;
  handleCreateFolder: () => void;
  onBackToList: () => void;
  selectedGroup: string | null;
  handleSelectGroup: (id: string) => void;
  deckGroups: any[];
  userId: string;
  icons: {
    Folder: any;
    Edit: any;
    Copy: any;
    Trash: any;
  };
  inlineStyles: any;
  handleFilter?: () => void;
  onFilterChange: (filterType: string, value: string) => void;
  onChatClick: (offer: any) => void;
  updateTradeStatus: (tradeId: string, newStatus: 'open' | 'pending' | 'accepted' | 'completed') => Promise<void>;
}

export const DeckBuilderHTML: React.FC<DeckBuilderHTMLProps> = (props) => {
  const [showFilterPanel, setShowFilterPanel] = useState(false);

  // ESTADOS PARA EL MODAL INTERNO
  const [showInternalModal, setShowInternalModal] = useState(false);
  const [modalSearch, setModalSearch] = useState('');
  const [modalFilteredCards, setModalFilteredCards] = useState<any[]>([]);
  const [offerSelectedCard, setOfferSelectedCard] = useState<any>(null);
  const [lookingForText, setLookingForText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Estado local para evitar "flasheos" de ofertas viejas al cambiar de carta
  const [isChangingCard, setIsChangingCard] = useState(false);

  const selectedCard = props.filteredDecks.find(c => c.id === props.selectedDeckId);

  // CLEANER EFECTO: Cuando el mazo/carta seleccionado cambia, marcamos momentáneamente como cargando
  useEffect(() => {
    setIsChangingCard(true);
    const timer = setTimeout(() => setIsChangingCard(false), 150);
    return () => clearTimeout(timer);
  }, [props.selectedDeckId]);

  // Lógica de búsqueda para el modal interno
  useEffect(() => {
    const fetchModalCards = async () => {
      if (modalSearch.length < 2) {
        setModalFilteredCards([]);
        return;
      }
      const { data } = await supabase.from('cards_library')
        .select('*')
        .ilike('name', `%${modalSearch}%`)
        .limit(8);
      setModalFilteredCards(data || []);
    };
    const timer = setTimeout(fetchModalCards, 300);
    return () => clearTimeout(timer);
  }, [modalSearch]);

  const handleSelectCardInModal = (card: any) => {
    setOfferSelectedCard(card);
    setModalSearch('');
    setModalFilteredCards([]);
  };

  // PUBLICAR TRATO DESDE EL MODAL INTERNO + DISPARO DE NOTIFICACIÓN DE CREACIÓN
  const handleSubmitTrade = async () => {
    if (!offerSelectedCard || !lookingForText || !props.userId) return;
    setIsSubmitting(true);
    try {
      const { data: profile } = await supabase.from('profiles').select('username').eq('id', props.userId).single();

      const { data: tradeData, error } = await supabase.from('trades').insert({
        owner_id: props.userId,
        owner_name: profile?.username || 'Anonymous',
        offering_card_id: offerSelectedCard.id,
        looking_for_text: lookingForText,
        status: 'open'
      }).select().single();

      if (error) throw error;

      await supabase.from('notifications').insert({
        user_id: props.userId,
        type: 'trade_created',
        title: 'Oferta Publicada',
        message: `Tu oferta para intercambiar a ${offerSelectedCard.name} ha sido lanzada al Marketplace con éxito.`,
        related_id: tradeData?.id || null,
        is_read: false
      });

      setShowInternalModal(false);
      setOfferSelectedCard(null);
      setLookingForText('');
      setModalSearch('');

    } catch (err) {
      console.error("Error publicando trade desde DeckBuilderHTML:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCleanFilterChange = (filterType: string, value: string) => {
    props.setSelectedDeckId(null);
    props.onFilterChange(filterType, value);
  };

  // ESTILOS DE ACUERDO A TUS REGLAS CSS SUMINISTRADAS
  const classicBtnStyle: React.CSSProperties = {
    cursor: 'pointer',
    textAlign: 'center',
    textDecoration: 'none',
    borderRadius: '5px',
    fontFamily: 'Verdana, Helvetica, Arial, sans-serif',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '9pt',
    padding: '4px 12px',
    background: 'linear-gradient(to bottom, #393d46, #2b2c31)',
    boxShadow: '0.5px 1px 2px rgba(255, 255, 255, 0.45), inset 0.5px 1px 1px rgba(255, 255, 255, 0.5)',
    border: '1px solid #34373b',
    color: '#F9F9F9',
    textShadow: 'none',
    gap: '6px'
  };

  const filterSelectStyle: React.CSSProperties = {
    background: '#1a1a1a',
    color: '#ccc',
    border: '1px solid #333',
    padding: '4px 8px',
    borderRadius: '2px',
    fontSize: '12px',
    outline: 'none',
    cursor: 'pointer',
    minWidth: '110px'
  };

  const renderStatusBadge = (status: string) => {
    let bgColor = '#333';
    let textColor = '#fff';
    let textDisplay = status.toUpperCase();

    if (status === 'open') { bgColor = 'rgba(0, 255, 204, 0.15)'; textColor = '#00ffcc'; textDisplay = 'Available'; }
    if (status === 'pending') { bgColor = 'rgba(234, 179, 8, 0.15)'; textColor = '#eab308'; textDisplay = 'In Discussion'; }
    if (status === 'accepted') { bgColor = 'rgba(34, 197, 94, 0.15)'; textColor = '#22c55e'; textDisplay = 'Accepted'; }
    if (status === 'completed') { bgColor = 'rgba(14, 116, 144, 0.3)'; textColor = '#a5f3fc'; textDisplay = 'Completed 🔒'; }

    return (
      <span style={{
        fontSize: '9px',
        fontWeight: 'bold',
        padding: '2px 6px',
        borderRadius: '4px',
        backgroundColor: bgColor,
        color: textColor,
        textTransform: 'uppercase',
        display: 'inline-block',
        alignSelf: 'flex-start',
        marginTop: '2px',
        border: `1px solid ${textColor}22`
      }}>
        {textDisplay}
      </span>
    );
  };

  return (
    <div style={{ ...props.inlineStyles.mainContainer, height: '100%', position: 'relative', overflow: 'hidden' }}>

      {/* --- MODAL POST OFFER --- */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: showInternalModal ? 0 : '-420px',
        width: '380px',
        height: '100%',
        background: '#121212',
        zIndex: 1100,
        boxShadow: '10px 0 30px rgba(0,0,0,0.9)',
        transition: 'left 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        padding: '30px',
        display: 'flex',
        flexDirection: 'column',
        borderRight: '1px solid #333',
        fontFamily: 'Verdana, sans-serif'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
          <h2 style={{ color: '#fff', margin: 0, fontSize: '18px', fontWeight: 'bold' }}>New Trade Request</h2>
          <button
            onClick={() => setShowInternalModal(false)}
            style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4px' }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13 1 L1 13 M1 1 L13 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <p style={{ fontSize: '11px', color: '#888', textTransform: 'uppercase', marginBottom: '8px' }}>Offer a card</p>
        <input
          type="text" placeholder="Search card..."
          value={modalSearch} onChange={(e) => setModalSearch(e.target.value)}
          style={{ ...props.inlineStyles.searchInput, flex: 'none', marginBottom: '15px', width: '100%' }}
        />

        {modalFilteredCards.length > 0 && (
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px',
            maxHeight: '250px', overflowY: 'auto', marginBottom: '20px', padding: '10px', justifyItems: 'center'
          }}>
            {modalFilteredCards.map(card => (
              <div key={card.id} onClick={() => handleSelectCardInModal(card)} style={{ cursor: 'pointer' }} className="card-hover-mini">
                <img src={card.image_url} alt={card.name} style={{ width: '120px', height: 'auto', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))' }} />
              </div>
            ))}
          </div>
        )}

        {offerSelectedCard && !modalSearch && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <img src={offerSelectedCard.image_url} alt="" style={{ width: '130px', height: 'auto', filter: 'drop-shadow(0 0 12px rgba(255,255,255,0.15))' }} />
            <button onClick={() => setOfferSelectedCard(null)} style={{ background: 'none', border: 'none', color: '#ff4444', fontSize: '11px', cursor: 'pointer', textDecoration: 'underline' }}>Change selection</button>
          </div>
        )}

        <p style={{ fontSize: '11px', color: '#888', textTransform: 'uppercase', marginBottom: '8px' }}>What do you want?</p>
        <textarea
          placeholder="Example: 2x Gardevoir ex..."
          value={lookingForText} onChange={(e) => setLookingForText(e.target.value)}
          style={{ width: '100%', height: '100px', background: '#222', color: '#fff', border: '1px solid #444', borderRadius: '6px', padding: '12px', fontSize: '13px', resize: 'none', marginBottom: '25px', outline: 'none' }}
        />

        <button
          disabled={!offerSelectedCard || !lookingForText || isSubmitting}
          onClick={handleSubmitTrade}
          style={{ ...props.inlineStyles.newTeamBtn, width: '100%', padding: '15px', backgroundColor: (offerSelectedCard && lookingForText) ? '#fff' : '#444', color: '#000' }}
        >
          {isSubmitting ? 'SENDING...' : 'PUBLISH OFFER'}
        </button>
      </div>

      {/* --- COLUMNA IZQUIERDA: PANEL DE OFERTAS --- */}
      <div style={{
        ...props.inlineStyles.teampane,
        height: '100%',
        overflowY: 'auto',
        width: '750px',
        borderRight: '1px solid rgba(136,136,136,0.2)',
        backgroundColor: 'rgba(0, 0, 0, 0.2)'
      }}>
        <div style={{ padding: '20px' }}>
          <h3 style={{ borderBottom: '2px solid #444', paddingBottom: '10px', marginBottom: '20px', color: '#fff' }}>
            {props.selectedDeckId ? `Market: ${selectedCard?.name || 'Loading...'}` : 'Active Trade Requests'}
          </h3>

          {isChangingCard ? (
            <div style={{ textAlign: 'center', color: '#888', marginTop: '40px' }}>Updating market offers...</div>
          ) : props.selectedDeckId ? (
            props.deckGroups.length > 0 ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px' }}>
                {props.deckGroups.map((offer) => {
                  const ownerWishlist = offer.profiles?.user_whitelist?.list || [];
                  const tradeStatus = offer.status || 'open';

                  return (
                    <div key={offer.id} style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'between',
                      background: 'rgba(30, 30, 35, 0.6)',
                      backdropFilter: 'blur(10px)',
                      padding: '12px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)',
                      transition: 'border-color 0.2s ease'
                    }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', height: '100%' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'start' }}>
                          {selectedCard && (
                            <img src={selectedCard.image_url} alt="card-offer"
                              style={{ width: '85px', height: 'auto', filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.6))' }}
                            />
                          )}
                          {renderStatusBadge(tradeStatus)}
                        </div>

                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                          <div style={{ fontWeight: 'bold', color: '#fff', fontSize: '13px', marginBottom: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {offer.profiles?.username || 'ANONYMOUS'}
                          </div>

                          <div style={{ color: '#888', fontSize: '10px', textTransform: 'uppercase', marginBottom: '2px' }}>Looking for:</div>
                          <div style={{ color: '#00ffcc', fontWeight: '600', fontSize: '12px', lineHeight: '1.3', minHeight: '32px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                            {offer.looking_for_text}
                          </div>

                          <div style={{ fontSize: '9px', marginTop: '6px', color: '#666', marginBottom: '10px' }}>
                            {new Date(offer.created_at).toLocaleDateString()}
                          </div>

                          {/* --- BOTONERA CONDICIONAL DEL CRM --- */}
                          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '6px' }}>

                            {/* Acción del Visitante: Mandar mensaje si está open o pending */}
                            {offer.owner_id !== props.userId && (tradeStatus === 'open' || tradeStatus === 'pending') && (
                              <button
                                className="new-team-btn"
                                style={{ ...classicBtnStyle, width: '100%', padding: '6px 10px', fontSize: '8.5pt' }}
                                onClick={() => props.onChatClick(offer)}
                              >
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19 19.5304 3.21071 20.0391 3.58579 20.4142C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                Send Message
                              </button>
                            )}

                            {/* Acción del Dueño: Aceptar o Rechazar cuando está en 'pending' */}
                            {offer.owner_id === props.userId && tradeStatus === 'pending' && (
                              <div style={{ display: 'flex', gap: '6px', width: '100%' }}>
                                <button
                                  style={{ ...classicBtnStyle, flex: 1, padding: '6px 4px', background: 'linear-gradient(to bottom, #16a34a, #15803d)', border: '1px solid #166534' }}
                                  onClick={() => props.updateTradeStatus(offer.id, 'accepted')}
                                >
                                  ✓ Accept
                                </button>
                                <button
                                  style={{ ...classicBtnStyle, flex: 1, padding: '6px 4px', background: 'linear-gradient(to bottom, #dc2626, #b91c1c)', border: '1px solid #991b1b' }}
                                  onClick={() => props.updateTradeStatus(offer.id, 'open')} // Al rechazar, vuelve a estar disponible para todos ('open')
                                >
                                  ✕ Decline
                                </button>
                              </div>
                            )}

                            {/* Acción de Cierre: Completar el intercambio una vez aceptado */}
                            {tradeStatus === 'accepted' && (
                              <button
                                style={{ ...classicBtnStyle, width: '100%', padding: '6px 10px', background: 'linear-gradient(to bottom, #2563eb, #1d4ed8)', border: '1px solid #1e40af' }}
                                onClick={() => props.updateTradeStatus(offer.id, 'completed')}
                              >
                                🔒 Mark Completed
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* --- LISTA DE DESEADOS (WHITELIST) --- */}
                      {ownerWishlist.length > 0 && (
                        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '8px', marginTop: '8px' }}>
                          <div style={{ fontSize: '9px', color: '#aaa', textTransform: 'uppercase', marginBottom: '6px', letterSpacing: '0.3px' }}>
                            Wishlist:
                          </div>
                          <div style={{ display: 'flex', gap: '2px', overflowX: 'auto', paddingBottom: '3px' }}>
                            {ownerWishlist.map((wantedCard: any) => (
                              <div key={wantedCard.id} style={{ flexShrink: 0, position: 'relative', marginRight: '4px' }} title={wantedCard.name}>
                                <img
                                  src={wantedCard.image_url}
                                  alt={wantedCard.name}
                                  style={{
                                    width: '72px',
                                    height: 'auto',
                                    borderRadius: '4px',
                                    border: '1px solid #444',
                                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.6))'
                                  }}
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div style={{ textAlign: 'center', color: '#888', marginTop: '40px' }}>No active offers found for this card.</div>
            )
          ) : (
            <div style={{ textAlign: 'center', color: '#666', marginTop: '50px', padding: '0 20px' }}>
              <div style={{ marginBottom: '10px', display: 'flex', justifyContent: 'center' }}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 12H16L14 15H10L8 12H2" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M5.45 5.11L2 12V18C2 18.5304 2.21071 19.0391 2.58579 19.4142C2.96086 19.7893 3.46957 20 4 20H20C20.5304 20 21.0391 19.7893 21.4142 19.4142C21.7893 19.0391 22 18.5304 22 18V12L18.55 5.11C18.3844 4.77618 18.1292 4.49679 17.813 4.3034C17.4967 4.11001 17.1312 4.00949 16.76 4H7.24C6.86878 4.00949 6.50327 4.11001 6.18704 4.3034C5.87081 4.49679 5.6156 4.77618 5.45 5.11V5.11Z" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              Select a card from the marketplace to view trade offers.
            </div>
          )}
        </div>
      </div>

      {/* --- PANEL CENTRAL: MARKETPLACE --- */}
      <div style={{ ...props.inlineStyles.centerPanel, flex: 1, height: '100%', overflowY: 'auto' }}>
        <div style={{ ...props.inlineStyles.centerHeader, marginRight: '50px' }}>
          <div className="dynamic-header-title">
            <h2 className="title-text">{props.currentFolderName}</h2>
          </div>
          <div style={{ ...props.inlineStyles.headerTop, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              className="new-team-btn"
              style={classicBtnStyle}
              onClick={() => setShowInternalModal(true)}
            >
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 1V13M1 7H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Post Offer
            </button>
            <button
              className="new-team-btn"
              style={{ ...classicBtnStyle, backgroundColor: showFilterPanel ? '#3e4149' : undefined }}
              onClick={() => setShowFilterPanel(!showFilterPanel)}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Filter
            </button>
            <input
              type="text" placeholder="Search by name..."
              value={props.searchTerm}
              onChange={(e) => {
                props.setSelectedDeckId(null);
                props.setSearchTerm(e.target.value);
              }}
              style={{ ...props.inlineStyles.searchInput, width: '100%' }}
            />
          </div>
        </div>

        {showFilterPanel && (
          <div style={{ margin: '0 50px 15px 0', padding: '12px', background: 'rgba(0, 0, 0, 0.2)', borderRadius: '4px', display: 'flex', flexWrap: 'wrap', gap: '10px', borderBottom: '1px solid #333' }}>
            <select style={filterSelectStyle} onChange={(e) => handleCleanFilterChange('category', e.target.value)}>
              <option value="">Category (All)</option>
              {["Pokémon", "Supporter", "Item", "Stadium", "Pokémon Tool"].map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            <select style={filterSelectStyle} onChange={(e) => handleCleanFilterChange('stage', e.target.value)}>
              <option value="">Stage (All)</option>
              {["Basic", "Stage1", "Stage2"].map(s => <option key={s} value={s}>{s}</option>)}
            </select>

            <select style={filterSelectStyle} onChange={(e) => handleCleanFilterChange('type', e.target.value)}>
              <option value="">Type (All)</option>
              {["Grass", "Fire", "Water", "Colorless", "Lightning", "Fighting", "Psychic", "Metal", "Dragon"].map(t => <option key={t} value={t}>{t}</option>)}
            </select>

            <select style={filterSelectStyle} onChange={(e) => handleCleanFilterChange('set', e.target.value)}>
              <option value="">Set (All)</option>
              {["B1", "A1", "A4", "A3", "B2", "A2", "A2b", "A3b", "A4a", "B1a", "A3a", "P-A", "A2a", "A1a", "A4b"].map(set => <option key={set} value={set}>{set}</option>)}
            </select>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '12px', paddingRight: '50px', paddingBottom: '20px' }}>
          {props.filteredDecks.length > 0 ? (
            props.filteredDecks.map((card) => (
              <div
                key={card.id}
                style={{
                  cursor: 'pointer',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  transition: 'transform 0.2s cubic-bezier(0.2, 0, 0.2, 1), box-shadow 0.2s ease, border-color 0.2s ease',
                  border: props.selectedDeckId === card.id ? '2px solid #00ffcc' : '2px solid rgba(255,255,255,0.05)',
                  transform: props.selectedDeckId === card.id ? 'scale(1.05) translateY(-4px)' : 'none',
                  boxShadow: props.selectedDeckId === card.id
                    ? '0 10px 20px rgba(0, 255, 210, 0.25), 0 0 12px rgba(0, 255, 210, 0.4)'
                    : '0 4px 6px rgba(0,0,0,0.3)',
                  zIndex: props.selectedDeckId === card.id ? 10 : 1,
                  backgroundColor: '#151515'
                }}
                onClick={() => props.setSelectedDeckId(card.id)}
              >
                <img
                  src={card.image_url}
                  alt={card.name}
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    transition: 'filter 0.2s ease',
                    filter: props.selectedDeckId === card.id ? 'brightness(1.1)' : 'brightness(0.95)'
                  }}
                />
              </div>
            ))
          ) : (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', color: '#666', marginTop: '40px' }}>No cards match search.</div>
          )}
        </div>
      </div>
    </div>
  );
};