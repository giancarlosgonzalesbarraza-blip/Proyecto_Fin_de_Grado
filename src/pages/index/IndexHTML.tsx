import React, { useState, useEffect } from 'react';
import './Index.css';
import { useIAMeta } from './ia_index/ia_search';

// Interfaz unificada con los campos de tu tabla cards_library
interface Card {
  id: string;
  name: string;
  image_url: string;
  type?: string;
  category?: string;
  stage?: string;
  local_set?: string;
  hp?: string;
  retreat?: number;
  attacks?: { name: string; damage: string; effect: string }[];
  weaknesses?: { type: string; value: string }[];
  abilities?: { name: string; effect: string; type: string }[];
  effect?: string;
}

interface IndexHTMLProps {
  filterStates: {
    showFilter: boolean;
    setShowFilter: (val: boolean) => void;
    selectedCategory: string;
    setSelectedCategory: (val: string) => void;
    selectedStage: string;
    setSelectedStage: (val: string) => void;
    selectedType: string;
    setSelectedType: (val: string) => void;
    selectedSet: string;
    setSelectedSet: (val: string) => void;
  };
  filterOptions: {
    categories: string[];
    stages: string[];
    types: string[];
    sets: string[];
  };
  inlineStyles: any;
  searchTerm: string;
  setSearchTerm: (val: string) => void;
  filteredDecks: any[];
  libraryCards: Card[];
  isSearching: boolean;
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
  icons: any;
  userId: string;
}

export const IndexHTML: React.FC<IndexHTMLProps> = (props) => {
  const { filterStates, filterOptions } = props;
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);

  // Estado para el control del Zoom In-Page
  const [isZoomed, setIsZoomed] = useState(false);

  // --- LÓGICA DE IA ---
  // Añadimos selectedAIDeck y setSelectedAIDeck que vienen del nuevo hook
  const { getMetaDecks, decks, loading, clearDecks, selectedAIDeck, setSelectedAIDeck } = useIAMeta();

  // Resetear los mazos de la IA cuando el usuario cambia de carta seleccionada
  useEffect(() => {
    clearDecks();
  }, [selectedCard]);

  const getFormattedCardText = (card: Card) => {
    let lines: string[] = [];
    lines.push(`${card.name} (ID: ${card.local_set || 'A1'}-${card.id.split('-').pop()}) x1`);

    if (card.hp && card.hp !== "N/A") lines.push(`HP: ${card.hp}`);

    const typePart = (card.type && card.type !== "N/A") ? `Type: ${card.type}` : "";
    const catPart = (card.category && card.category !== "N/A") ? `Category: ${card.category}` : "";

    if (typePart || catPart) {
      lines.push([typePart, catPart].filter(Boolean).join(" | "));
    }

    if (card.stage && card.stage !== "N/A") lines.push(`Stage: ${card.stage}`);
    if (card.retreat !== undefined && card.retreat !== null) lines.push(`Retreat Cost: ${card.retreat}`);

    lines.push("--------------------------");

    if (card.abilities && card.abilities.length > 0) {
      card.abilities.forEach(ability => {
        lines.push(`[Ability] ${ability.name}: ${ability.effect}`);
      });
      lines.push("--------------------------");
    }

    if (card.effect && card.effect.trim() !== "") {
      lines.push(`Effect: ${card.effect}`);
      lines.push("--------------------------");
    }

    if (card.attacks && card.attacks.length > 0) {
      lines.push("Attacks:");
      card.attacks.forEach(atk => {
        lines.push(`  - ${atk.name} (${atk.damage}): ${atk.effect || 'No additional effect.'}`);
      });
    }

    if (card.weaknesses && card.weaknesses.length > 0) {
      const wText = card.weaknesses.map(w => `${w.type} ${w.value}`).join(', ');
      lines.push(`Weakness: ${wText}`);
    }
    lines.push("---");

    return lines.join("\n");
  };

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  // SVGs
  const IconSearch = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );

  const IconCopy = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
  const IconZoom = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
      <line x1="11" y1="8" x2="11" y2="14" />
      <line x1="8" y1="11" x2="14" y2="11" />
    </svg>
  );

  return (
    <div style={{ ...props.inlineStyles.mainContainer, height: '100%', position: 'relative' }}>

      {/* MODAL DE ZOOM */}
      {isZoomed && selectedCard && (
        <div
          onClick={() => setIsZoomed(false)}
          style={{
            position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
            backgroundColor: 'rgba(0,0,0,0.92)', zIndex: 9999,
            display: 'flex', justifyContent: 'center', alignItems: 'center',
            cursor: 'zoom-out', backdropFilter: 'blur(4px)'
          }}
        >
          <img
            src={selectedCard.image_url}
            alt="Zoom view"
            style={{ maxHeight: '90vh', borderRadius: '12px', boxShadow: '0 0 60px rgba(0,0,0,0.8)' }}
          />
          <div style={{ position: 'absolute', bottom: '30px', color: '#666', fontFamily: 'monospace', fontSize: '9pt', letterSpacing: '2px' }}>
            CLICK ANYWHERE TO EXIT
          </div>
        </div>
      )}

      {/* COLUMNA CENTRAL */}
      <div style={{ ...props.inlineStyles.centerPanel, height: '100%', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
        <div style={props.inlineStyles.centerHeader}>
          <div style={props.inlineStyles.headerTop}>
            <div style={{ position: 'relative' }}>
              <button className="no-border-btn new-team-btn" onClick={() => filterStates.setShowFilter(!filterStates.showFilter)}>
                Filter
              </button>
              {filterStates.showFilter && (
                <div style={{ position: 'absolute', top: '100%', left: 0, zIndex: 100, background: '#1a1a1a', border: '1px solid #333', padding: '15px', borderRadius: '8px', width: '280px', marginTop: '10px', boxShadow: '0 10px 25px rgba(0,0,0,0.5)' }}>
                  <div style={{ marginBottom: '15px', paddingBottom: '15px', borderBottom: '1px solid #222' }}>
                    <p style={{ fontSize: '8pt', color: '#666', marginBottom: '8px', fontWeight: 'bold' }}>CATEGORY</p>
                    <select style={{ width: '100%', padding: '6px', background: '#222', color: '#fff', border: '1px solid #333', borderRadius: '4px' }} value={filterStates.selectedCategory} onChange={(e) => filterStates.setSelectedCategory(e.target.value)}>
                      <option value="">All Categories</option>
                      {filterOptions.categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <p style={{ fontSize: '8pt', color: '#666', marginBottom: '8px', fontWeight: 'bold' }}>SETS</p>
                    <select style={{ width: '100%', padding: '6px', background: '#222', color: '#fff', border: '1px solid #333', borderRadius: '4px' }} value={filterStates.selectedSet} onChange={(e) => filterStates.setSelectedSet(e.target.value)}>
                      <option value="">All Sets</option>
                      {filterOptions.sets.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
              )}
            </div>
            <div style={{ position: 'relative', flex: 1, display: 'flex', alignItems: 'center' }}>
              <input type="text" placeholder="Search library cards..." className="no-border-input" value={props.searchTerm} onChange={(e) => props.setSearchTerm(e.target.value)} style={{ ...props.inlineStyles.searchInput, paddingLeft: '35px' }} />
              <div style={{ position: 'absolute', left: '10px', opacity: 0.4 }}><IconSearch /></div>
            </div>
          </div>
        </div>

        <div style={{ flex: 1, padding: '10px' }}>
          {props.isSearching ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#444' }}>
              <p>Fetching data...</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '10px' }}>
              {props.libraryCards.map((card) => (
                <div
                  key={card.id}
                  style={{
                    cursor: 'pointer',
                    transition: 'transform 0.2s ease',
                    transform: selectedCard?.id === card.id ? 'scale(1.05)' : 'scale(1)',
                    zIndex: selectedCard?.id === card.id ? 2 : 1
                  }}
                  onClick={() => setSelectedCard(card)}
                >
                  <img
                    src={card.image_url}
                    alt={card.name}
                    style={{
                      width: '100%',
                      borderRadius: '4px',
                      boxShadow: selectedCard?.id === card.id ? '0 4px 12px rgba(0,0,0,0.5)' : '0 2px 5px rgba(0,0,0,0.3)',
                      border: selectedCard?.id === card.id ? '1px solid #888' : '1px solid #222'
                    }}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* COLUMNA DERECHA: PANEL DE DETALLES */}
      <div style={{ flex: 1, height: '100%', overflowY: 'auto', borderLeft: '1px solid #222' }}>
        {/* Padding superior aumentado para bajar el contenido */}
        <div style={{ padding: '60px 25px 25px 25px' }}>
          {selectedCard ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>

              {/* Box de info a la derecha de la imagen */}
              <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                <div style={{ flex: '0 0 180px', position: 'relative' }}>
                  <img
                    src={selectedCard.image_url}
                    alt={selectedCard.name}
                    style={{
                      width: '100%',
                      borderRadius: '8px',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.7)',
                      cursor: 'zoom-in'
                    }}
                    onClick={() => setIsZoomed(true)}
                  />
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '5px',
                    marginTop: '10px',
                    color: '#555',
                    fontSize: '6.5pt',
                    textTransform: 'uppercase',
                    letterSpacing: '1.5px'
                  }}>
                    <IconZoom /> Click to inspect
                  </div>
                </div>

                {/* Box de Información (Monocromático, sin verde) */}
                <div style={{
                  flex: 1,
                  background: '#0a0a0a',
                  padding: '15px',
                  borderRadius: '6px',
                  color: '#dddddd',
                  fontFamily: '"Fira Code", monospace',
                  fontSize: '8pt',
                  border: '1px solid #222',
                  position: 'relative',
                  boxShadow: 'inset 0 0 15px rgba(0,0,0,0.5)',
                  minHeight: '220px'
                }}>
                  <button
                    onClick={() => handleCopyText(getFormattedCardText(selectedCard))}
                    style={{ position: 'absolute', top: '8px', right: '8px', padding: '5px', background: '#1a1a1a', border: '1px solid #333', borderRadius: '4px', cursor: 'pointer', color: '#666' }}
                    title="Copy info"
                  >
                    <IconCopy />
                  </button>
                  <div style={{ color: '#444', fontSize: '7pt', marginBottom: '10px', fontWeight: 'bold' }}>DATA_OUTPUT_STDOUT</div>
                  <pre style={{ margin: 0, whiteSpace: 'pre-wrap', lineHeight: '1.5' }}>
                    {getFormattedCardText(selectedCard)}
                  </pre>
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: '8pt', color: '#444', marginBottom: '15px', textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '1px solid #222', paddingBottom: '5px' }}>
                  Featured In Decks
                </h3>

                {decks.length === 0 && !loading && (
                  <button
                    className="no-border-btn"
                    style={{
                      width: '100%',
                      padding: '12px',
                      background: '#111',
                      border: '1px solid #333',
                      color: '#888',
                      fontSize: '7.5pt',
                      cursor: 'pointer',
                      borderRadius: '4px',
                      letterSpacing: '2px',
                      transition: 'all 0.2s'
                    }}
                    onClick={() => getMetaDecks(selectedCard.name)}
                    onMouseOver={(e) => e.currentTarget.style.borderColor = '#555'}
                    onMouseOut={(e) => e.currentTarget.style.borderColor = '#333'}
                  >
                    [ RUN_META_USAGE_SCAN ]
                  </button>
                )}

                {/* ESTADO DE CARGA */}
                {loading && (
                  <div style={{
                    padding: '20px',
                    textAlign: 'center',
                    color: '#81AAF2',
                    fontSize: '8pt',
                    fontFamily: 'monospace',
                    letterSpacing: '2px'
                  }}>
                    {">"} ANALYZING META-DATA...
                  </div>
                )}

                {!loading && decks.map((deck, index) => (
                  <div
                    key={index}
                    className={`rank-slot blocklink dark ${selectedAIDeck?.name === deck.name ? 'active' : ''}`}
                    onClick={() => setSelectedAIDeck(deck)}
                    style={{
                      cursor: 'pointer',
                      border: selectedAIDeck?.name === deck.name ? '1px solid #81AAF2' : '1px solid transparent',
                      marginBottom: '8px'
                    }}
                  >
                    <div className="rank-number">#{index + 1}</div>
                    <div className="rank-info">
                      <span className="rank-name">{deck.name}</span>
                      <span className="rank-meta">AI Suggestion • {deck.winrate} Winrate</span>
                    </div>
                    <div className="rank-icons">
                      {deck.icons.map((icon, i) => (
                        <span key={i} className={`picon ${icon}`}></span>
                      ))}
                    </div>
                  </div>
                ))}

                {/* NUEVO: PREVISUALIZACIÓN DEL MAZO SELECCIONADO */}
                {selectedAIDeck && (
                  <div style={{
                    marginTop: '20px',
                    padding: '15px',
                    background: '#050505',
                    border: '1px dashed #333',
                    borderRadius: '4px',
                    animation: 'fadeIn 0.3s ease'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', alignItems: 'center' }}>
                      <span style={{ color: '#81AAF2', fontSize: '7pt', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>
                        DECKLIST_PREVIEW: {selectedAIDeck.name}
                      </span>
                      <button
                        onClick={() => {
                          const listText = selectedAIDeck.cards.map((c: any) => `${c.name} (ID: ${c.id}) x${c.quantity}`).join('\n');
                          handleCopyText(listText);
                        }}
                        style={{
                          background: '#111',
                          border: '1px solid #333',
                          color: '#666',
                          cursor: 'pointer',
                          fontSize: '6.5pt',
                          padding: '3px 8px',
                          borderRadius: '3px'
                        }}
                      >
                        COPY_LIST
                      </button>
                    </div>

                    <div style={{
                      maxHeight: '200px',
                      overflowY: 'auto',
                      fontFamily: '"Fira Code", monospace',
                      fontSize: '7.5pt',
                      color: '#888',
                      lineHeight: '1.6'
                    }}>
                      {selectedAIDeck.cards.map((card: any, i: number) => (
                        <div key={card.id || i} style={{ borderBottom: '1px solid #111', padding: '4px 0' }}>
                          <span style={{ color: '#444' }}>{String(i + 1).padStart(2, '0')}</span> {card.name} (ID: {card.id}) x{card.quantity}
                          {card.type && <span style={{ color: '#555', fontSize: '7pt' }}> | Type: {card.type}</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

            </div>
          ) : (
            <div style={{ textAlign: 'center', marginTop: '100px', opacity: 0.15 }}>
              <IconSearch />
              <p style={{ marginTop: '10px', fontSize: '10pt', color: '#fff' }}>Select a card to view data</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};