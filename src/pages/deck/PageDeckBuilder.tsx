/* pages/deck/PageDeckBuilder.tsx */
import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../../components/common/navbar';
import { DeckBuilderHTML } from './DeckBuilderHTML';
import { supabase } from '../../lib/supabaseClient';

interface Card {
  id: string;
  name: string;
  image_url: string;
  type?: string;
  category?: string;
  stage?: string;
  retreat?: number;
  attacks?: any[];
  weaknesses?: any[];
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

interface LimitlessDeck {
  name: string;
  share: string;
  winrate: string;
  sprites: string[];
}

const BACKGROUND_FILES = [
  { id: 'bg1', fileName: 'fondo1.png', displayName: 'Background 1' },
  { id: 'bg2', fileName: 'fondo2.png', displayName: 'Background 2' },
  { id: 'bg3', fileName: 'fondo3.jpg', displayName: 'Background 3' },
  { id: 'bg4', fileName: 'fondo4.jpg', displayName: 'Background 4' },
  { id: 'bg5', fileName: 'fondo5.jpg', displayName: 'Background 5' },
];

const BG_STORAGE_KEY = 'deckbuilder-pref-bg';

// 📊 Lista global fija del Metagame
const MOCKED_META_DATA: LimitlessDeck[] = [
  { name: "Pikachu ex / Zapdos ex", share: "18.45%", winrate: "54.20%", sprites: ["pikachu", "zapdos"] },
  { name: "Charizard ex / Moltres ex", share: "14.20%", winrate: "52.85%", sprites: ["charizard", "moltres"] },
  { name: "Mewtwo ex / Gardevoir", share: "12.10%", winrate: "53.10%", sprites: ["mewtwo", "gardevoir"] },
  { name: "Starmie ex / Greninja", share: "9.55%", winrate: "51.40%", sprites: ["starmie", "greninja"] },
  { name: "Venusaur ex / Celebi", share: "7.12%", winrate: "50.30%", sprites: ["venusaur", "celebi"] },
  { name: "Dragonite / Weezing", share: "6.40%", winrate: "49.80%", sprites: ["dragonite", "weezing"] },
  { name: "Marowak ex / Lucario", share: "5.85%", winrate: "51.10%", sprites: ["marowak", "lucario"] },
  { name: "Melmetal / Dialga", share: "4.90%", winrate: "48.70%", sprites: ["melmetal", "dialga"] },
  { name: "Articuno ex / Frosmoth", share: "4.15%", winrate: "50.25%", sprites: ["articuno", "frosmoth"] },
  { name: "Gengar ex / Alakazam", share: "3.15%", winrate: "47.60%", sprites: ["gengar", "alakazam"] }
];

export default function PageDeckBuilder() {
  const [userId, setUserId] = useState<string>("");
  const [deckGroups, setDeckGroups] = useState<DeckGroup[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<string | null>('all');
  const [selectedDeckId, setSelectedDeckId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [deleteConfirmDeckId, setDeleteConfirmDeckId] = useState<string | null>(null);
  const [showChat, setShowChat] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  const [currentBgFile, setCurrentBgFile] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const savedBg = localStorage.getItem(BG_STORAGE_KEY);
      return savedBg || 'fondo4.jpg';
    }
    return 'fondo4.jpg';
  });

  const configRef = useRef<HTMLDivElement>(null);
  const bgPath = '../../public-images/ui/backgrounds/';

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

  const handleBgChange = (fileName: string) => {
    setCurrentBgFile(fileName);
    localStorage.setItem(BG_STORAGE_KEY, fileName);
    setShowConfig(false);
  };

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

  const handleBackToList = () => {
    setSelectedDeckId(null);
    if (userId) fetchDecksFromSupabase(userId);
  };

  const handleNotificationClick = (relatedId: string) => {
    console.log("Notificación interactuada desde la edición de mazos. ID:", relatedId);
    setShowChat(true);
  };

  const handleExportToClipboard = async (deck: Deck) => {
    try {
      if (!deck.cards || deck.cards.length === 0) return alert("El mazo está vacío");

      const text = deck.cards.map(item => {
        const c = item.card;
        let detail = `${c.name} (ID: ${c.id}) x${item.count}\n`;
        if (c.type) detail += `Type: ${c.type}\n`;
        if (c.category) detail += `Category: ${c.category}\n`;
        if (c.stage) detail += `Stage: ${c.stage}\n`;
        if (c.retreat !== undefined && c.retreat !== null) detail += `Retreat Cost: ${c.retreat}\n`;

        if (c.abilities && Array.isArray(c.abilities) && c.abilities.length > 0) {
          detail += `Abilities:\n${c.abilities.map(a => `   - ${a.name}: ${a.effect}`).join('\n')}\n`;
        }
        if (c.attacks && Array.isArray(c.attacks) && c.attacks.length > 0) {
          detail += `Attacks:\n${c.attacks.map(a => `   - ${a.name}: ${a.damage || 0} dmg${a.effect ? ` (${a.effect})` : ''}`).join('\n')}\n`;
        }
        if (c.weaknesses && Array.isArray(c.weaknesses) && c.weaknesses.length > 0) {
          detail += `Weakness: ${c.weaknesses.map(w => `${w.type} ${w.value}`).join(', ')}\n`;
        }
        if (c.effect) detail += `Effect: ${c.effect}\n`;

        return detail;
      }).join('---\n\n');

      await navigator.clipboard.writeText(text);
      alert("Mazo detallado copiado al portapapeles (Formato compatible).");
    } catch (err) {
      alert("Error al copiar");
    }
  };

  const handleCreateDeck = async () => {
    if (!userId) return alert("Inicia sesión para crear mazos");
    const folderId = (selectedGroup !== 'all' && selectedGroup !== 'main') ? selectedGroup : null;
    const newDeck = {
      user_id: userId,
      name: "Nuevo Mazo",
      cards: [],
      is_public: false,
      folder_id: folderId
    };
    const { data, error } = await supabase.from('decks').insert([newDeck]).select().single();
    if (error) alert("Error al crear: " + error.message);
    else {
      await fetchDecksFromSupabase(userId);
      setSelectedDeckId(data.id);
    }
  };

  const handleCreateFolder = async () => {
    const folderName = prompt("Nombre de la nueva carpeta:");
    if (!folderName || !userId) return;
    const { error } = await supabase.from('folders').insert([{ name: folderName, user_id: userId }]);
    if (error) alert("Error al crear carpeta: " + error.message);
    else fetchDecksFromSupabase(userId);
  };

  const handleExecuteDeleteDeck = async (deckId: string) => {
    const { error } = await supabase.from('decks').delete().eq('id', deckId);
    if (error) alert("Error al borrar: " + error.message);
    else {
      if (selectedDeckId === deckId) setSelectedDeckId(null);
      setDeleteConfirmDeckId(null);
      fetchDecksFromSupabase(userId);
    }
  };

  const allDecks: Deck[] = deckGroups.flatMap((g) => g.decks);
  const filteredDecks: Deck[] = (selectedGroup === 'all'
    ? allDecks
    : deckGroups.find((g) => g.id === selectedGroup)?.decks || []
  ).filter((d) => d.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const currentFolderName = selectedGroup === 'all' ? 'All Teams' : deckGroups.find((g) => g.id === selectedGroup)?.name || '';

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
      className="deckbuilder-main-container"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${bgPath}${currentBgFile})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        transition: 'background-image 0.3s ease'
      }}
    >
      <Navbar />

      <div style={inlineStyles.root}>
        <DeckBuilderHTML
          currentFolderName={currentFolderName}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filteredDecks={filteredDecks}
          selectedDeckId={selectedDeckId}
          setSelectedDeckId={setSelectedDeckId}

          deleteConfirmDeckId={deleteConfirmDeckId}
          setDeleteConfirmDeckId={setDeleteConfirmDeckId}
          handleExecuteDeleteDeck={handleExecuteDeleteDeck}

          handleCreateDeck={handleCreateDeck}
          handleCopyDeck={handleExportToClipboard}
          handleCreateFolder={handleCreateFolder}
          onBackToList={handleBackToList}
          selectedGroup={selectedGroup}
          handleSelectGroup={(id) => { setSelectedGroup(id); setSelectedDeckId(null); }}
          deckGroups={deckGroups}
          icons={icons}
          inlineStyles={inlineStyles}
          userId={userId}

          showChat={showChat}
          setShowChat={setShowChat}
          showConfig={showConfig}
          setShowConfig={setShowConfig}
          currentBgFile={currentBgFile}
          backgroundFiles={BACKGROUND_FILES}
          bgPath={bgPath}
          handleBgChange={handleBgChange}
          handleNotificationClick={handleNotificationClick}
          configRef={configRef}

          limitlessPocketDecks={MOCKED_META_DATA}
        />
      </div>
    </div>
  );
}

const inlineStyles: Record<string, React.CSSProperties> = {
  root: {
    display: 'flex',
    width: '100%',
    height: 'calc(100vh - 50px)',
    fontFamily: 'Verdana, sans-serif',
    color: '#DDD',
    overflow: 'hidden'
  },
  mainContainer: { display: 'flex', width: '100%', height: '100%' },
  folderPane: { width: '200px', height: '100%', background: '#484848', borderRight: '1px solid #888', display: 'flex', flexDirection: 'column', zIndex: 2 },
  folderList: { display: 'flex', flexDirection: 'column', height: '100%' },
  folderListAfter: { flex: '1 1 0%', borderRight: '1px solid #888' },
  selectFolder: { display: 'block', padding: '4px 0 4px 15px', border: '0', background: 'transparent', color: '#DDD', fontSize: '9pt', textAlign: 'left', cursor: 'pointer', width: '100%', borderRight: '1px solid #888' },
  selectFolderActive: { background: 'rgba(14, 18, 21, 0.6)', color: '#FFF', borderTop: '1px solid #888', borderBottom: '1px solid #888', borderLeft: '1px solid #888', borderRight: 'none', borderTopLeftRadius: '4px', borderBottomLeftRadius: '4px', width: 'calc(100% + 1px)', position: 'relative', zIndex: 10 },
  folderSep: { height: '12px' },
  centerPanel: { width: '600px', height: '100%', background: 'transparent', borderLeft: '1px solid rgba(136,136,136,0.3)', padding: '10px', display: 'flex', flexDirection: 'column', zIndex: 1, overflowY: 'auto' },
  centerHeader: { marginBottom: '15px' },
  headerTop: { display: 'flex', gap: '8px' },
  newTeamBtn: { padding: '5px 10px', background: '#eee', borderRadius: '4px', color: '#000', border: '1px solid #888', fontWeight: 'bold', cursor: 'pointer' },
  searchInput: { flex: 1, padding: '5px', borderRadius: '3px', border: '1px solid #444', background: 'rgba(34,34,34,0.7)', color: '#fff' },
  teampane: { flex: 1, height: '100%', background: 'transparent', borderLeft: '1px solid rgba(68,68,68,0.3)' }
};