/* DeckBuilderHTML.tsx */
import React, { useState, useEffect } from 'react';
import './DeckBuilder.css';
import { Preview } from './preview/preview';
import { Notifications } from '../../components/panel/notifications';
import { ChatComponent } from '../../components/chat_global/chat_component';
import { supabase } from '../../lib/supabaseClient';

interface LimitlessDeck {
  name: string;
  share: string;
  winrate: string;
  sprites: string[];
}

interface Card {
  id: string;
  name: string;
  image_url: string;
  type?: string;      
  local_set?: string; 
  category?: string; 
  stage?: string;
  retreat?: number;
  attacks?: any[];
  weaknesses?: any[];
  abilities?: any[];
  effect?: string;
}

interface DeckBuilderHTMLProps {
  currentFolderName: string;
  searchTerm: string;
  setSearchTerm: (val: string) => void;
  filteredDecks: any[];
  selectedDeckId: string | null;
  setSelectedDeckId: (id: string | null) => void;
  deleteConfirmDeckId: string | null;
  setDeleteConfirmDeckId: (id: string | null) => void;
  handleExecuteDeleteDeck: (id: string) => void;
  handleCreateDeck: () => void;
  handleCopyDeck: (deck: any) => void;
  handleCreateFolder: () => void;
  onBackToList: () => void;
  selectedGroup: string | null;
  handleSelectGroup: (id: string) => void;
  deckGroups: any[];
  userId: string;
  icons: { Folder: any; Edit: any; Copy: any; Trash: any; };
  inlineStyles: any;
  showChat: boolean;
  setShowChat: (val: boolean) => void;
  showConfig: boolean;
  setShowConfig: (val: boolean) => void;
  currentBgFile: string;
  backgroundFiles: any[];
  bgPath: string;
  handleBgChange: (fileName: string) => void;
  handleNotificationClick: (id: string) => void;
  configRef: React.RefObject<HTMLDivElement>;
  limitlessPocketDecks: LimitlessDeck[];
}

export const DeckBuilderHTML: React.FC<DeckBuilderHTMLProps> = (props) => {
  const { Folder, Edit, Copy, Trash } = props.icons;
  const selectedDeckData = props.filteredDecks.find(d => d.id === props.selectedDeckId);

  // --- Estados para el Mazo Seleccionado y su buscador ---
  const [deckCards, setDeckCards] = useState<{ card: Card, count: number }[]>([]);
  const [cardSearchQuery, setCardSearchQuery] = useState('');
  const [cardSearchResults, setCardSearchResults] = useState<Card[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // --- 🛠️ Criterio de Ordenamiento ---
  const [sortCriterion, setSortCriterion] = useState<'none' | 'set_alpha' | 'type_alpha'>('none');

  const currentTotal = deckCards.reduce((sum, item) => sum + item.count, 0);

  // Cargar cartas desde el jsonb de tu mazo seleccionado
  useEffect(() => {
    if (!props.selectedDeckId || !selectedDeckData) {
      setDeckCards([]);
      return;
    }

    if (selectedDeckData.cards && Array.isArray(selectedDeckData.cards)) {
      const formatted = selectedDeckData.cards.map((item: any) => {
        return {
          card: item.card || item,
          count: item.count || 1
        };
      });
      setDeckCards(formatted);
    } else {
      setDeckCards([]);
    }
  }, [props.selectedDeckId, selectedDeckData]);

  // Buscador reactivo por texto leyendo de 'cards_library'
  useEffect(() => {
    if (cardSearchQuery.trim().length < 2) {
      if (sortCriterion === 'none') {
        setCardSearchResults([]);
      }
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const timer = setTimeout(async () => {
      try {
        let query = supabase.from('cards_library').select('*').ilike('name', `%${cardSearchQuery}%`);
        
        if (sortCriterion === 'set_alpha') query = query.order('local_set', { ascending: true });
        if (sortCriterion === 'type_alpha') query = query.order('type', { ascending: true });

        const { data, error } = await query; 

        if (error) throw error;
        if (data) setCardSearchResults(data);
      } catch (err) {
        console.error("Error buscando en cards_library:", err);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [cardSearchQuery, sortCriterion]);

  // 🛠️ FUNCIÓN AL HACER CLIC EN LOS BOTONES (Carga directa si el buscador está vacío)
  const handleToggleSort = async (criterion: 'set_alpha' | 'type_alpha') => {
    const nextCriterion = sortCriterion === criterion ? 'none' : criterion;
    setSortCriterion(nextCriterion);

    if (cardSearchQuery.trim().length < 2) {
      if (nextCriterion === 'none') {
        setCardSearchResults([]);
        return;
      }

      setIsSearching(true);
      try {
        let columnToSort = nextCriterion === 'set_alpha' ? 'local_set' : 'type';
        const { data, error } = await supabase
          .from('cards_library')
          .select('*')
          .order(columnToSort, { ascending: true });

        if (error) throw error;
        if (data) setCardSearchResults(data);
      } catch (err) {
        console.error("Error al ordenar la biblioteca global:", err);
      } finally {
        setIsSearching(false);
      }
    }
  };

  // Lógica secundaria de ordenamiento en memoria por si acaso
  const processedCards = React.useMemo(() => {
    const result = [...cardSearchResults];
    if (sortCriterion === 'set_alpha') {
      result.sort((a, b) => (a.local_set || '').localeCompare(b.local_set || ''));
    } else if (sortCriterion === 'type_alpha') {
      result.sort((a, b) => (a.type || '').localeCompare(b.type || ''));
    }
    return result;
  }, [cardSearchResults, sortCriterion]);

  const addCardFromSearch = (newCard: Card) => {
    setDeckCards(prev => {
      const existingIndex = prev.findIndex(item => item.card.id === newCard.id);
      if (existingIndex !== -1) {
        const updated = [...prev];
        updated[existingIndex] = { ...updated[existingIndex], count: updated[existingIndex].count + 1 };
        return updated;
      }
      return [...prev, { card: newCard, count: 1 }];
    });
  };

  const getFolderName = (folderId?: string) => {
    if (!folderId) return 'Sin Carpeta';
    const group = props.deckGroups.find(g => g.id === folderId);
    return group ? group.name : 'Sin Carpeta';
  };

  const randomPokemonPool = [
    'pikachu', 'charizard', 'mewtwo', 'starmie', 'blastoise', 'venusaur', 'gengar', 'zapdos', 'moltres'
  ];

  const getLocalDeckSprites = (deckName: string): string[] => {
    const nameLower = deckName.toLowerCase();
    if (nameLower.includes('pikachu')) return ['pikachu', 'zapdos'];
    if (nameLower.includes('charizard')) return ['charizard', 'moltres'];
    if (nameLower.includes('mewtwo')) return ['mewtwo', 'gardevoir'];
    
    let hash1 = 0;
    for (let i = 0; i < deckName.length; i++) {
      hash1 = deckName.charCodeAt(i) + ((hash1 << 5) - hash1);
    }
    const index1 = Math.abs(hash1) % randomPokemonPool.length;
    return [randomPokemonPool[index1], randomPokemonPool[(index1 + 1) % randomPokemonPool.length]];
  };

  return (
    <div className="html-main-wrapper">
      <div className="config-background-wrapper" ref={props.configRef}>
        {props.userId && <Notifications userId={props.userId} onNotificationClick={props.handleNotificationClick} />}
        <button className="sd-action-btn chat-toggle-btn" onClick={() => props.setShowChat(!props.showChat)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
        </button>
        <button className="sd-action-btn config-toggle-btn" onClick={() => props.setShowConfig(!props.showConfig)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1-2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
        </button>
        {props.showConfig && (
          <div className="config-dropdown-menu">
            <p className="menu-title">Select Background</p>
            {props.backgroundFiles.map((bg) => (
              <button key={bg.id} className={`menu-item-btn ${props.currentBgFile === bg.fileName ? 'active' : ''}`} onClick={() => props.handleBgChange(bg.fileName)}>
                <div className="bg-thumbnail" style={{ backgroundImage: `url(${props.bgPath}${bg.fileName})` }} />
                <span>{bg.displayName}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {props.userId && <ChatComponent userId={props.userId} isOpen={props.showChat} onClose={() => props.setShowChat(false)} />}

      {/* COLUMNA IZQUIERDA */}
      <div className="html-folder-pane">
        <div className="folder-list-container">
          <button className={`folder-btn-item ${props.selectedGroup === 'all' ? 'active' : ''}`} onClick={() => props.handleSelectGroup('all')}>
            <div className="folder-inner-layout"><span className="folder-icon-container folder-icon-dots">•••</span><span className="folder-text-label">(all)</span></div>
          </button>
          {props.deckGroups.map(group => (
            <button key={group.id} className={`folder-btn-item ${props.selectedGroup === group.id ? 'active' : ''}`} onClick={() => props.handleSelectGroup(group.id)}>
              <div className="folder-inner-layout"><span className="folder-icon-container"><Folder size={14} /></span><span className="folder-text-label">{group.name}</span></div>
            </button>
          ))}
          <div className="folder-separator"></div>
          <button className="folder-btn-item add-folder-btn" onClick={props.handleCreateFolder}>
            <div className="folder-inner-layout"><span className="folder-icon-container folder-icon-plus">＋</span><span className="folder-text-label">(add folder)</span></div>
          </button>
        </div>
      </div>

      {/* COLUMNA CENTRAL */}
      <div className="html-center-panel" style={props.inlineStyles.centerPanel}>
        {props.selectedDeckId ? (
          <div className="preview-mode-wrapper">
            <button className="btn-back-list" onClick={props.onBackToList}>← List</button>
            <Preview
              deckId={props.selectedDeckId}
              deckName={selectedDeckData?.name || "Sin nombre"}
              userId={props.userId}
              deckCards={deckCards}
              setDeckCards={setDeckCards}
            />
          </div>
        ) : (
          <>
            <div style={props.inlineStyles.centerHeader}>
              <div className="dynamic-header-title"><Folder size={24} className="header-icon-margin" /><h2 className="title-text">{props.currentFolderName}</h2></div>
              <div style={props.inlineStyles.headerTop}>
                <button id="new-team-button" className="no-border-btn" style={props.inlineStyles.newTeamBtn} onClick={props.handleCreateDeck}>
                  <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="new-team-svg">
                    <circle cx="12" cy="12" r="11" strokeWidth="2.5"></circle>
                    <line x1="12" y1="6" x2="12" y2="18" strokeWidth="2.5"></line>
                    <line x1="6" y1="12" x2="18" y2="12" strokeWidth="2.5"></line>
                  </svg>
                  New Team
                </button>
                <input type="text" placeholder="search teams" className="no-border-input" style={props.inlineStyles.searchInput} value={props.searchTerm} onChange={(e) => props.setSearchTerm(e.target.value)} />
              </div>
            </div>
            <ul className="teamlist">
              {props.filteredDecks.map((deck) => {
                const isConfirmingDelete = props.deleteConfirmDeckId === deck.id;
                const deckSprites = getLocalDeckSprites(deck.name);
                return (
                  <li key={deck.id} className="team-li">
                    <div className={`rank-slot blocklink dark ${props.selectedDeckId === deck.id ? 'active' : ''}`} onClick={() => props.setSelectedDeckId(deck.id)}>
                      <div className="rank-info"><span className="rank-name">{deck.name}</span><span className="rank-meta">Carpeta: {getFolderName(deck.folder_id)}</span></div>
                      <div className="rank-icons">
                        {deckSprites.map((sprite, sIdx) => (
                          <img key={sIdx} src={`https://r2.limitlesstcg.net/pokemon/gen9/${sprite.toLowerCase()}.png`} alt={sprite} style={{ width: '38px', height: '38px', objectFit: 'contain', marginLeft: sIdx > 0 ? '-10px' : '0px', zIndex: 10 - sIdx }} />
                        ))}
                      </div>
                    </div>
                    {isConfirmingDelete ? (
                      <div className="delete-warning-box">
                        <p>¿Borrar: {deck.name}?</p>
                        <button onClick={() => props.handleExecuteDeleteDeck(deck.id)}>Sí</button>
                        <button onClick={() => props.setDeleteConfirmDeckId(null)}>No</button>
                      </div>
                    ) : (
                      <div className="team-actions">
                        <button className="sd-action-btn" onClick={() => props.setSelectedDeckId(deck.id)}><Edit /></button>
                        <button className="sd-action-btn" onClick={(e) => { e.stopPropagation(); props.handleCopyDeck(deck); }}><Copy /></button>
                        <button className="sd-action-btn delete" onClick={(e) => { e.stopPropagation(); props.setDeleteConfirmDeckId(deck.id); }}><Trash /></button>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>

      <div className="section-divider-vertical"></div>

      {/* COLUMNA DERECHA */}
      <div className="html-right-pane" style={{ ...props.inlineStyles.teampane, overflowY: 'auto' }}>
        <div className="roomlist html-roomlist-padding">
          <div className="html-ranking-spacing">
            
            {props.selectedDeckId ? (
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <h3 className="section-title" style={{ marginBottom: '12px' }}>Añadir Cartas al Mazo ({currentTotal} añadidas)</h3>
                
                {/* Caja del Buscador */}
                <div style={{ position: 'relative', marginBottom: '10px' }}>
                  <input
                    type="text"
                    className="preview-search-input"
                    style={{ 
                      width: '100%', 
                      padding: '10px', 
                      borderRadius: '4px', 
                      background: '#1c1c1c',
                      color: '#fff', 
                      border: '1px solid #444', 
                      fontSize: '11pt',
                      cursor: 'text'
                    }}
                    placeholder="Escribe el nombre de una carta..."
                    value={cardSearchQuery}
                    onChange={(e) => setCardSearchQuery(e.target.value)}
                  />
                  {isSearching && (
                    <div style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', fontSize: '9pt', color: '#888' }}>
                      Cargando...
                    </div>
                  )}
                </div>

                {/* 🛠 * BOTONES DE ORDENAMIENTO GLOBAL INDEPENDIENTES */}
                <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                  <button 
                    onClick={() => handleToggleSort('set_alpha')}
                    style={{
                      flex: 1,
                      padding: '8px 6px',
                      fontSize: '9pt',
                      borderRadius: '4px',
                      border: '1px solid #444',
                      cursor: 'pointer',
                      fontWeight: sortCriterion === 'set_alpha' ? 'bold' : 'normal',
                      background: sortCriterion === 'set_alpha' ? '#3a5a40' : '#222',
                      color: '#fff',
                      transition: 'background 0.2s'
                    }}
                  >
                    {sortCriterion === 'set_alpha' ? '✓ Por Set' : 'Ordenar por Set'}
                  </button>

                  <button 
                    onClick={() => handleToggleSort('type_alpha')}
                    style={{
                      flex: 1,
                      padding: '8px 6px',
                      fontSize: '9pt',
                      borderRadius: '4px',
                      border: '1px solid #444',
                      cursor: 'pointer',
                      fontWeight: sortCriterion === 'type_alpha' ? 'bold' : 'normal',
                      background: sortCriterion === 'type_alpha' ? '#3a5a40' : '#222',
                      color: '#fff',
                      transition: 'background 0.2s'
                    }}
                  >
                    {sortCriterion === 'type_alpha' ? '✓ Por Tipo' : 'Ordenar por Tipo'}
                  </button>
                </div>

                {/* Parrilla de 5 Columnas */}
                {processedCards.length > 0 ? (
                  <div 
                    className="cards-search-grid" 
                    style={{ 
                      display: 'grid', 
                      gridTemplateColumns: 'repeat(5, 1fr)', 
                      gap: '6px', 
                      background: '#151515', 
                      padding: '8px', 
                      borderRadius: '6px',
                      border: '1px solid #333',
                      maxHeight: 'calc(100vh - 280px)', 
                      overflowY: 'auto'
                    }}
                  >
                    {processedCards.map(card => (
                      <div 
                        key={card.id} 
                        className="grid-card-item" 
                        onClick={() => addCardFromSearch(card)}
                        title={`${card.name}\nSet: ${card.local_set || 'N/A'}\nTipo: ${card.type || 'N/A'}`}
                        style={{ 
                          cursor: 'pointer', 
                          display: 'flex', 
                          flexDirection: 'column', 
                          alignItems: 'center',
                          transition: 'transform 0.12s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.06)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                      >
                        <img 
                          src={card.image_url || 'https://via.placeholder.com/120x170?text=No+Img'} 
                          alt={card.name} 
                          style={{ 
                            width: '100%', 
                            height: 'auto', 
                            borderRadius: '4px', 
                            boxShadow: '0 2px 4px rgba(0,0,0,0.6)',
                            aspectRatio: '3/4',
                            objectFit: 'cover'
                          }} 
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  !isSearching && (
                    <p style={{ color: '#888', fontSize: '10pt', textAlign: 'center', marginTop: '20px' }}>
                      {sortCriterion !== 'none' 
                        ? 'No hay cartas para mostrar.' 
                        : 'Usa los botones superiores o escribe un nombre para ver cartas.'}
                    </p>
                  )
                )}
              </div>
            ) : (
              <>
                <div style={{ marginBottom: '12px' }}>
                  <h3 className="section-title" style={{ margin: 0 }}>Limitless Meta (Pocket)</h3>
                </div>

                {props.limitlessPocketDecks && props.limitlessPocketDecks.length > 0 ? (
                  props.limitlessPocketDecks.map((deck, index) => (
                    <div key={index} className="rank-slot blocklink dark dynamic-meta-hover" style={{ cursor: 'pointer', marginBottom: '8px' }}>
                      <div className="rank-number">#{index + 1}</div>
                      <div className="rank-info">
                        <span className="rank-name">{deck.name}</span>
                        <span className="rank-meta">Uso: {deck.share} • <strong>{deck.winrate} WR</strong></span>
                      </div>
                      <div className="rank-icons">
                        {deck.sprites.map((sprite, sIdx) => (
                          <img key={sIdx} src={`https://r2.limitlesstcg.net/pokemon/gen9/${sprite.toLowerCase()}.png`} alt={sprite} style={{ width: '38px', height: '38px', objectFit: 'contain', marginLeft: sIdx > 0 ? '-10px' : '0px' }} />
                        ))}
                      </div>
                    </div>
                  ))
                ) : (
                  <p style={{ fontSize: '9pt', color: '#888', textAlign: 'center', marginTop: '20px' }}>Cargando los mejores mazos de Limitless...</p>
                )}
              </>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};