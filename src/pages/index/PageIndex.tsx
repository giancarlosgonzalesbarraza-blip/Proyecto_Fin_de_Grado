import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../../components/common/navbar';
import { IndexHTML } from './IndexHTML';
import { supabase } from '../../lib/supabaseClient';

// --- INTERFACES ---
// Corregido: hp ahora es string para coincidir con IndexHTML y evitar el error 2719
interface Card {
  id: string;
  name: string;
  image_url: string;
  type?: string;
  rarity?: string;
  local_set?: string;
  hp?: string; // Cambiado de number a string para unificar tipos
  description?: string;
  stage?: string;
  attacks?: any[];
  weaknesses?: any[];
  retreat?: number;
  illustrator?: string;
  category?: string;
  abilities?: any[];
  effect?: string;
}

interface Deck {
  id: string;
  name: string;
  user_id: string;
  cards?: { card: Card, count: number }[];
  updated_at?: string;
  format?: string;
  folder_id?: string | null;
}

interface DeckGroup {
  id: string;
  name: string;
  decks: Deck[];
}

// --- CONSTANTES ---
const BACKGROUND_FILES = [
  { id: 'bg1', fileName: 'fondo1.png', displayName: 'Background 1' },
  { id: 'bg2', fileName: 'fondo2.png', displayName: 'Background 2' },
  { id: 'bg3', fileName: 'fondo3.jpg', displayName: 'Background 3' },
  { id: 'bg4', fileName: 'fondo4.jpg', displayName: 'Background 4' },
  { id: 'bg5', fileName: 'fondo5.jpg', displayName: 'Background 5' },
];

const BG_STORAGE_KEY = 'deckbuilder-pref-bg';

export default function PageDeckBuilder() {
  // --- ESTADOS DE LA LIBRERÍA ---
  const [libraryCards, setLibraryCards] = useState<Card[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // --- ESTADOS DE USUARIO Y MAZOS ---
  const [userId, setUserId] = useState<string>("");
  const [deckGroups, setDeckGroups] = useState<DeckGroup[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<string | null>('all');
  const [selectedDeckId, setSelectedDeckId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // --- ESTADOS DE FILTROS ---
  const [showFilter, setShowFilter] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedStage, setSelectedStage] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedSet, setSelectedSet] = useState("");

  // --- CONFIGURACIÓN DE UI ---
  const [showConfig, setShowConfig] = useState(false);
  const configRef = useRef<HTMLDivElement>(null);
  const bgPath = '../../public-images/ui/backgrounds/';

  const [currentBgFile, setCurrentBgFile] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const savedBg = localStorage.getItem(BG_STORAGE_KEY);
      return savedBg || 'fondo4.jpg';
    }
    return 'fondo4.jpg';
  });

  const filterOptions = {
    categories: ["Pokémon", "Supporter", "Item", "Stadium", "Pokémon Tool"],
    stages: ["Basic", "Stage 1", "Stage 2"],
    types: ["Grass", "Fire", "Water", "Colorless", "Lightning", "Fighting", "Psychic", "Metal", "Dragon"],
    sets: ["B1", "A1", "A4", "A3", "B2", "A2", "A2b", "A3b", "A4a", "B1a", "A3a", "P-A", "A2a", "A1a", "A4b"]
  };

  // --- LÓGICA DE FILTRADO DE MAZOS PROPIOS ---
  const allDecks: Deck[] = deckGroups.flatMap((g) => g.decks);
  const filteredDecks: Deck[] = (selectedGroup === 'all'
    ? allDecks
    : deckGroups.find((g) => g.id === selectedGroup)?.decks || []
  ).filter((d) => d.name.toLowerCase().includes(searchTerm.toLowerCase()));

  // --- FETCH: CARTAS DE LA LIBRERÍA (cards_library) ---
  const fetchLibraryCards = async () => {
    setIsSearching(true);
    try {
      let query = supabase.from('cards_library').select('*');

      if (searchTerm) query = query.ilike('name', `%${searchTerm}%`);
      if (selectedCategory) query = query.eq('category', selectedCategory);
      if (selectedType) query = query.eq('type', selectedType);
      if (selectedStage) query = query.eq('stage', selectedStage);
      if (selectedSet) query = query.eq('local_set', selectedSet);

      const { data, error } = await query.limit(100);

      if (error) throw error;
      setLibraryCards(data || []);
    } catch (err) {
      console.error("Error fetching library:", err);
    } finally {
      setIsSearching(false);
    }
  };

  // --- EFECTOS ---
  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setUserId(session.user.id);
        fetchDecksFromSupabase(session.user.id);
      }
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
    const timer = setTimeout(() => {
      fetchLibraryCards();
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm, selectedCategory, selectedStage, selectedType, selectedSet]);

  // --- MANEJADORES DE DATOS ---
  const fetchDecksFromSupabase = async (uid: string) => {
    const { data: foldersData } = await supabase
      .from('folders')
      .select('*')
      .eq('user_id', uid)
      .order('name');

    const { data: decksData, error } = await supabase
      .from('decks')
      .select('*')
      .eq('user_id', uid)
      .order('updated_at', { ascending: false });

    if (!error && decksData) {
      const groups: DeckGroup[] = [];
      groups.push({
        id: 'main',
        name: 'Mis Mazos',
        decks: decksData.filter(d => !d.folder_id) as Deck[]
      });

      foldersData?.forEach(folder => {
        groups.push({
          id: folder.id,
          name: folder.name,
          decks: decksData.filter(d => d.folder_id === folder.id) as Deck[]
        });
      });
      setDeckGroups(groups);
    }
  };

  const handleBgChange = (fileName: string) => {
    setCurrentBgFile(fileName);
    localStorage.setItem(BG_STORAGE_KEY, fileName);
    setShowConfig(false);
  };

  const handleBackToList = () => {
    setSelectedDeckId(null);
    if (userId) fetchDecksFromSupabase(userId);
  };

  const handleCreateDeck = async () => {
    if (!userId) return alert("Inicia sesión para crear mazos");
    const folderId = (selectedGroup !== 'all' && selectedGroup !== 'main') ? selectedGroup : null;
    const { data, error } = await supabase.from('decks').insert([{
      user_id: userId,
      name: "Nuevo Mazo",
      cards: [],
      folder_id: folderId
    }]).select().single();

    if (error) alert(error.message);
    else {
      await fetchDecksFromSupabase(userId);
      setSelectedDeckId(data.id);
    }
  };

  const handleDeleteDeck = async (deckId: string) => {
    if (!window.confirm("¿Borrar mazo?")) return;
    const { error } = await supabase.from('decks').delete().eq('id', deckId);
    if (!error) {
      if (selectedDeckId === deckId) setSelectedDeckId(null);
      fetchDecksFromSupabase(userId);
    }
  };

  const icons = {
    Folder: ({ size = 20, style = {} }: any) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
      </svg>
    ),
    Edit: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>,
    Copy: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>,
    Trash: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
  };

  return (
    <div
      className="index-main-container"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${bgPath}${currentBgFile})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        transition: 'background-image 0.3s ease'
      }}
    >
      <Navbar />

      <div className="config-background-wrapper" ref={configRef}>
        <button className="sd-action-btn config-toggle-btn" onClick={() => setShowConfig(!showConfig)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
        </button>
        {showConfig && (
          <div className="config-dropdown-menu">
            <p className="menu-title">Select Background</p>
            {BACKGROUND_FILES.map((bg) => (
              <button key={bg.id} className={`menu-item-btn ${currentBgFile === bg.fileName ? 'active' : ''}`} onClick={() => handleBgChange(bg.fileName)}>
                <div className="bg-thumbnail" style={{ backgroundImage: `url(${bgPath}${bg.fileName})` }} />
                <span>{bg.displayName}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div style={inlineStyles.root}>
        <IndexHTML
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filteredDecks={filteredDecks}
          libraryCards={libraryCards}
          isSearching={isSearching}
          selectedDeckId={selectedDeckId}
          setSelectedDeckId={setSelectedDeckId}
          handleDeleteDeck={handleDeleteDeck}
          handleCreateDeck={handleCreateDeck}
          handleCopyDeck={() => { }}
          handleCreateFolder={() => { }}
          onBackToList={handleBackToList}
          selectedGroup={selectedGroup}
          handleSelectGroup={(id) => { setSelectedGroup(id); setSelectedDeckId(null); }}
          deckGroups={deckGroups}
          icons={icons}
          inlineStyles={inlineStyles}
          userId={userId}
          filterStates={{
            showFilter, setShowFilter,
            selectedCategory, setSelectedCategory,
            selectedStage, setSelectedStage,
            selectedType, setSelectedType,
            selectedSet, setSelectedSet
          }}
          filterOptions={filterOptions}
        />
      </div>
    </div>
  );
}

const inlineStyles: Record<string, React.CSSProperties> = {
  root: {
    display: 'flex', width: '100%', height: 'calc(100vh - 50px)',
    fontFamily: 'Verdana, sans-serif', color: '#DDD', overflow: 'hidden'
  },
  mainContainer: { display: 'flex', width: '100%', height: '100%' },
  folderPane: { width: '200px', height: '100%', background: '#484848', borderRight: '1px solid #888', display: 'flex', flexDirection: 'column', zIndex: 2 },
  centerPanel: { width: '600px', height: '100%', background: 'transparent', borderLeft: '1px solid rgba(136,136,136,0.3)', padding: '10px', display: 'flex', flexDirection: 'column', zIndex: 1, overflowY: 'auto' },
  centerHeader: { marginBottom: '15px' },
  headerTop: { display: 'flex', gap: '8px' },
  searchInput: { flex: 1, padding: '5px', borderRadius: '3px', border: '1px solid #444', background: 'rgba(34,34,34,0.7)', color: '#fff' },
  teampane: { flex: 1, height: '100%', background: 'transparent', borderLeft: '1px solid rgba(68,68,68,0.3)' }
};