import { useEffect, useState, useCallback } from 'react';
import { ShoppingCart, User, Search, MessageSquare, Repeat, ArrowLeft, Filter, Plus, X, Send, Maximize2, LogOut, Check } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient'; 
import '../styles/Trade.css';

export default function PageTrade() {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [libraryResults, setLibraryResults] = useState<any[]>([]);
  const [selectedCard, setSelectedCard] = useState<any>(null);
  const [trades, setTrades] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [activeTrade, setActiveTrade] = useState<any>(null);
  const [zoomedCard, setZoomedCard] = useState<{ src: string; alt: string; } | null>(null);

  // --- ESTADOS PARA POST OFFER ---
  const [showPostModal, setShowPostModal] = useState(false);
  const [postSearchTerm, setPostSearchTerm] = useState("");
  const [postSearchResults, setPostSearchResults] = useState<any[]>([]);
  const [cardToOffer, setCardToOffer] = useState<any>(null);
  const [lookingForText, setLookingForText] = useState("");

  // Obtener perfil y sesión (Corregido 'owner' por 'id')
  const getProfile = useCallback(async (userId: string) => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (!error && data) {
      setProfile(data);
    }
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) getProfile(currentUser.id);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) {
        getProfile(currentUser.id);
      } else {
        setProfile(null);
      }
    });

    return () => subscription.unsubscribe();
  }, [getProfile]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
    navigate('/');
  };

  const handleProtectedAction = (action: () => void) => {
    if (!user) navigate('/login');
    else action();
  };

  // Bloquear scroll cuando hay modales abiertos
  useEffect(() => {
    if (activeTrade || zoomedCard || showPostModal) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'auto';
  }, [activeTrade, zoomedCard, showPostModal]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Buscador de la galería principal
  const searchCards = useCallback(async (text: string) => {
    if (!text.trim()) { setLibraryResults([]); return; }
    setLoading(true);
    const { data } = await supabase
      .from('cards_library')
      .select('*')
      .ilike('name', `%${text}%`)
      .limit(20);
    setLibraryResults(data || []);
    setLoading(false);
  }, []);

  // Buscador interno del Modal de Posteo
  const searchCardsForPost = useCallback(async (text: string) => {
    if (!text.trim()) { setPostSearchResults([]); return; }
    const { data } = await supabase
      .from('cards_library')
      .select('*')
      .ilike('name', `%${text}%`)
      .limit(8);
    setPostSearchResults(data || []);
  }, []);

  const fetchTradesForCard = async (cardId: string) => {
    setLoading(true);
    const { data } = await supabase
      .from('trades')
      .select('*')
      .eq('offering_card_id', cardId);
    setTrades(data || []);
    setLoading(false);
  };

  // Debounces
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!selectedCard) searchCards(searchTerm);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm, selectedCard, searchCards]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (showPostModal) searchCardsForPost(postSearchTerm);
    }, 300);
    return () => clearTimeout(timer);
  }, [postSearchTerm, showPostModal, searchCardsForPost]);

  const handleCardClick = (card: any) => {
    setSelectedCard(card);
    fetchTradesForCard(card.id);
  };

  const handleOpenZoom = (src: string, alt: string) => setZoomedCard({ src, alt });
  const handleCloseZoom = () => setZoomedCard(null);
  const closeChat = () => setActiveTrade(null);

  // Acción de publicar en Supabase
  const handlePublishOffer = async () => {
    if (!cardToOffer || !user) return;
    setLoading(true);
    
    const { error } = await supabase.from('trades').insert({
      owner_id: user.id,
      owner_name: profile?.username || 'Trainer',
      offering_card_id: cardToOffer.id,
      looking_for_text: lookingForText,
    });

    if (!error) {
      alert("OFFER PUBLISHED ON MARKET!");
      setShowPostModal(false);
      setCardToOffer(null);
      setLookingForText("");
      setPostSearchTerm("");
      // Opcional: Si estabas viendo esa carta, refresca los trades
      if (selectedCard?.id === cardToOffer.id) fetchTradesForCard(selectedCard.id);
    } else {
      alert("Error: " + error.message);
    }
    setLoading(false);
  };

  return (
    <div className="tr-wrapper">
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-left-group">
          <div className="logo" onClick={() => navigate('/')} style={{cursor: 'pointer'}}>
            <img src="/public-images/IconPage.png" alt="Logo" style={{ width: '65px', height: '65px' }} className="object-contain" />
          </div>
          <ul className="nav-links">
            <li><Link to="/">HOME</Link></li>
            <li><a href="#deck-builder">DECK BUILDER</a></li>
            <li><Link to="/trade" className="active">TRADE</Link></li>
            <li><a href="#index">INDEX</a></li>
          </ul>
        </div>
        
        <div className="nav-right-group">
          <button className="shop-btn"><ShoppingCart size={18} /></button>
          
          {user ? (
            <>
              <div className="user-profile-nav" onClick={() => navigate('/profile')}>
                <img 
                  src={profile?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}`} 
                  alt="Profile" 
                  className="nav-avatar" 
                />
                <span className="nav-username">{profile?.username || 'Trainer'}</span>
              </div>
              <button className="logout-btn" onClick={handleLogout} title="Log Out">
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <button onClick={() => navigate('/login')} className="login-btn flex items-center gap-2">
              <User size={18} /> LOGIN
            </button>
          )}
        </div>
      </nav>

      <main className="tr-container">
        <header className="tr-header-centered">
          <h1 className="tr-main-title">{selectedCard ? selectedCard.name : "CARD MARKET"}</h1>
        </header>

        <section className="tr-toolbar">
          <div className="tr-search-box-small">
            <Search size={18} className="tr-search-icon" />
            <input 
              type="text" 
              placeholder="POKÉMON NAME..." 
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); if (selectedCard) setSelectedCard(null); }}
              className="tr-input-mini"
            />
          </div>
          <div className="tr-action-group">
            <button className="tr-btn-util"><Filter size={16} /> FILTER</button>
            <button className="tr-btn-main" onClick={() => handleProtectedAction(() => setShowPostModal(true))}>
              <Plus size={16} /> POST OFFER
            </button>
          </div>
        </section>

        {selectedCard && (
          <div className="tr-back-container">
            <button onClick={() => setSelectedCard(null)} className="tr-back-link">
              <ArrowLeft size={14} /> BACK TO SEARCH
            </button>
          </div>
        )}

        <div className={selectedCard ? "tr-list-view" : "tr-gallery-view"}>
          {loading && !showPostModal && !activeTrade ? (
            <div className="tr-centered-content"><div className="tr-spinner-small"></div></div>
          ) : !selectedCard ? (
            libraryResults.map((card) => (
              <img key={card.id} src={card.image_url} alt={card.name} className="tr-card-pure" onClick={() => handleCardClick(card)} />
            ))
          ) : (
            trades.length > 0 ? (
              trades.map((offer) => (
                <div key={offer.id} className="tr-trade-row">
                  <div className="tr-row-user"><span className="user-tag">@{offer.owner_name}</span></div>
                  <div className="tr-row-info">
                    <div className="tr-info-item"><Repeat size={14} /> <span>GIVING: <strong>{selectedCard.name}</strong></span></div>
                    <div className="tr-info-item"><MessageSquare size={14} /> <span>WANTS: <strong>{offer.looking_for_text || "OFFERS"}</strong></span></div>
                  </div>
                  <button className="tr-row-btn" onClick={() => handleProtectedAction(() => setActiveTrade(offer))}>
                    CONTACT
                  </button>
                </div>
              ))
            ) : (
              <div className="tr-centered-content">NO OFFERS FOUND FOR THIS CARD.</div>
            )
          )}
        </div>
      </main>

      {/* --- MODAL POST OFFER --- */}
      {showPostModal && (
        <div className="chat-overlay overlay-left">
          <div className="chat-backdrop" onClick={() => setShowPostModal(false)}></div>
          <div className="chat-side-panel post-panel">
            <div className="chat-header">
              <div className="chat-header-left">
                <Plus size={20} className="mr-2" />
                <span>CREATE NEW OFFER</span>
              </div>
              <button className="close-chat-btn" onClick={() => setShowPostModal(false)}>
                <X size={24} />
              </button>
            </div>
            
            <div className="post-content p-8">
              <label className="tr-label">1. SEARCH & SELECT CARD</label>
              <div className="tr-search-box-small mb-4">
                <Search size={18} className="tr-search-icon" />
                <input 
                  type="text" 
                  placeholder="TYPE POKÉMON NAME..." 
                  className="tr-input-mini"
                  value={postSearchTerm}
                  onChange={(e) => setPostSearchTerm(e.target.value)}
                />
              </div>

              {postSearchResults.length > 0 && !cardToOffer && (
                <div className="post-search-results grid grid-cols-4 gap-3 mb-6">
                  {postSearchResults.map(card => (
                    <img 
                      key={card.id} 
                      src={card.image_url} 
                      className="cursor-pointer border-2 border-transparent hover:border-black hover:scale-105 transition-all"
                      onClick={() => { setCardToOffer(card); setPostSearchTerm(""); setPostSearchResults([]); }}
                    />
                  ))}
                </div>
              )}

              {cardToOffer && (
                <div className="selected-card-preview flex items-center gap-6 p-4 border-4 border-black shadow-[8px_8px_0px_#000] mb-8 bg-white">
                  <img src={cardToOffer.image_url} className="w-24 drop-shadow-md" alt="Selected" />
                  <div className="flex-1">
                    <p className="font-black uppercase text-lg leading-none mb-2">{cardToOffer.name}</p>
                    <span className="text-[10px] bg-black text-white px-2 py-1 font-bold italic">READY TO TRADE</span>
                    <div className="mt-3">
                      <button className="text-[11px] text-red-600 font-black uppercase underline" onClick={() => setCardToOffer(null)}>Change Card</button>
                    </div>
                  </div>
                  <Check className="text-green-600" size={30} />
                </div>
              )}

              <label className="tr-label">2. WHAT DO YOU WANT IN RETURN?</label>
              <textarea 
                className="tr-input-mini w-full h-32 p-4 mb-6 border-4 border-black focus:bg-gray-50" 
                placeholder="Example: Charizard, Mewtwo, or any Rare card..."
                value={lookingForText}
                onChange={(e) => setLookingForText(e.target.value)}
              />

              <button 
                className="tr-btn-main w-full py-4" 
                disabled={!cardToOffer || loading}
                onClick={handlePublishOffer}
              >
                {loading ? "SYNCING TO MARKET..." : "CONFIRM & POST OFFER"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- MODAL CHAT --- */}
      {activeTrade && (
        <div className="chat-overlay">
          <div className="chat-backdrop" onClick={closeChat}></div>
          <div className="chat-side-panel">
            <div className="chat-info-section dark-gradient">
              <div className="info-header">
                <h3>TRADE DETAILS</h3>
                <span className="user-tag yellow">@{activeTrade.owner_name}</span>
              </div>
              <div className="info-card-display" onClick={() => handleOpenZoom(selectedCard.image_url, selectedCard.name)}>
                <p className="label white">OFFERING (CLICK TO ZOOM):</p>
                <div className="card-zoom-wrapper-mini">
                  <img src={selectedCard.image_url} alt="Offering" className="img-mini-detail" />
                  <div className="zoom-hint"><Maximize2 size={20} /></div>
                </div>
              </div>
              <div className="info-wishlist">
                <p className="label white">WISHLIST / WANTS:</p>
                <div className="wishlist-text-box dark">{activeTrade.looking_for_text || "OPEN TO OFFERS"}</div>
              </div>
            </div>

            <div className="chat-box-section">
              <div className="chat-header">
                <div className="chat-header-left"><span className="chat-status-dot"></span><span>CONVERSATION</span></div>
                <button className="close-chat-btn" onClick={closeChat}><X size={24} /></button>
              </div>
              <div className="chat-messages">
                <div className="msg-system">Discussion about {selectedCard.name}</div>
                <div className="msg-bubble incoming">Hello! I'm interested in this card.</div>
              </div>
              <div className="chat-input-area">
                <input type="text" placeholder="WRITE A MESSAGE..." />
                <button className="btn-send"><Send size={18}/></button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- ZOOM MODAL --- */}
      {zoomedCard && (
        <div className="card-zoom-overlay" onClick={handleCloseZoom}>
          <button className="card-zoom-close" onClick={handleCloseZoom}><X size={32} /></button>
          <img src={zoomedCard.src} alt={zoomedCard.alt} className="card-zoom-image" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
}