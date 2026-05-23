//useTradeLogic.ts
import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';

export const useTradeLogic = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [libraryResults, setLibraryResults] = useState<any[]>([]);
  const [selectedCard, setSelectedCard] = useState<any>(null);
  const [trades, setTrades] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [activeTrade, setActiveTrade] = useState<any>(null);
  const [zoomedCard, setZoomedCard] = useState<{ src: string; alt: string; } | null>(null);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [showPostModal, setShowPostModal] = useState(false);
  const [postSearchTerm, setPostSearchTerm] = useState("");
  const [postSearchResults, setPostSearchResults] = useState<any[]>([]);
  const [cardToOffer, setCardToOffer] = useState<any>(null);
  const [lookingForText, setLookingForText] = useState("");
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const categoryTypes = ["Pokémon", "Item", "Supporter", "Pokémon Tool", "Stadium"];

  const getProfile = useCallback(async (userId: string) => {
    const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single();
    if (!error && data) setProfile(data);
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
      if (currentUser) getProfile(currentUser.id);
      else { setProfile(null); setMessages([]); }
    });
    return () => subscription.unsubscribe();
  }, [getProfile]);

  useEffect(() => {
    document.body.style.overflow = (activeTrade || zoomedCard || showPostModal || showFilterModal) ? 'hidden' : 'auto';
  }, [activeTrade, zoomedCard, showPostModal, showFilterModal]);

  const searchCards = useCallback(async (text: string, filters: string[]) => {
    setLoading(true);
    let query = supabase.from('cards_library').select('*');
    if (text) query = query.ilike('name', `%${text}%`);
    if (filters.length > 0) query = query.in('category', filters);
    const { data } = await query.order('name', { ascending: true }).limit(100);
    setLibraryResults(data || []);
    setLoading(false);
  }, []);

  const searchCardsForPost = useCallback(async (text: string) => {
    if (!text.trim()) { setPostSearchResults([]); return; }
    const { data } = await supabase.from('cards_library').select('*').ilike('name', `%${text}%`).limit(12);
    setPostSearchResults(data || []);
  }, []);

  const fetchTradesForCard = async (cardId: string) => {
    setLoading(true);
    const { data } = await supabase.from('trades').select('*').eq('offering_card_id', cardId);
    setTrades(data || []);
    setLoading(false);
  };

  useEffect(() => {
    const timer = setTimeout(() => { if (!selectedCard) searchCards(searchTerm, activeFilters); }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm, selectedCard, activeFilters, searchCards]);

  useEffect(() => {
    const timer = setTimeout(() => { if (showPostModal) searchCardsForPost(postSearchTerm); }, 300);
    return () => clearTimeout(timer);
  }, [postSearchTerm, showPostModal, searchCardsForPost]);

  const handleProtectedAction = (action: () => void) => {
    if (!user) navigate('/login');
    else action();
  };

  const handleCardClick = (card: any) => { setSelectedCard(card); fetchTradesForCard(card.id); };
  const toggleFilter = (category: string) => { setActiveFilters(prev => prev.includes(category) ? prev.filter(t => t !== category) : [...prev, category]); };
  const handleOpenZoom = (src: string, alt: string) => setZoomedCard({ src, alt });
  const handleCloseZoom = () => setZoomedCard(null);

  const handlePublishOffer = async () => {
  if (!cardToOffer || !user) return;
  setLoading(true);
  const { error } = await supabase.from('trades').insert({
    owner_id: user.id,
    owner_name: profile?.username || 'Trainer',
    offering_card_id: cardToOffer.id,
    looking_for_text: lookingForText,
    status: 'open' // <-- Forzamos el estado inicial del CRM aquí
  });
  if (!error) {
    setShowPostModal(false); setCardToOffer(null); setLookingForText(""); setPostSearchTerm("");
    if (selectedCard?.id === cardToOffer.id) fetchTradesForCard(selectedCard.id);
  }
  setLoading(false);
};

const updateTradeStatus = async (tradeId: string, newStatus: 'open' | 'pending' | 'accepted' | 'completed') => {
  setLoading(true);
  const { error } = await supabase
    .from('trades')
    .update({ status: newStatus })
    .eq('id', tradeId);

  if (!error) {
    // Si el trade que estamos editando es el que el usuario tiene abierto en pantalla, actualizamos su estado local
    if (activeTrade && activeTrade.id === tradeId) {
      setActiveTrade((prev: any) => ({ ...prev, status: newStatus }));
    }
    // Refrescamos la lista de trades de la carta seleccionada para que se vean los cambios
    if (selectedCard) fetchTradesForCard(selectedCard.id);
  } else {
    console.error("Error al actualizar el estado en el CRM:", error.message);
  }
  setLoading(false);
};

  const fetchMessages = useCallback(async (tradeId: string) => {
    if (!tradeId || !user) return;
    const { data, error } = await supabase
      .from('messages')
      .select('*, profiles!sender_id (username, avatar_url)')
      .eq('trade_id', tradeId)
      .order('created_at', { ascending: true });
    if (error) { console.error("Error fetching messages:", error.message); return; }
    const formattedMessages = data?.map((msg: any) => ({ ...msg, sender: msg.profiles }));
    setMessages(formattedMessages || []);
  }, [user]);

  useEffect(() => {
    if (!activeTrade) { setMessages([]); return; }
    fetchMessages(activeTrade.id);
    const channel = supabase
      .channel(`room:${activeTrade.id}`)
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'messages',
        filter: `trade_id=eq.${activeTrade.id}`
      }, () => { fetchMessages(activeTrade.id); })
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [activeTrade, fetchMessages]);

  const sendMessage = async () => {
    if (!newMessage.trim() || !user || !activeTrade) return;
    const messageText = newMessage;
    setNewMessage("");
    const isOwner = user.id === activeTrade.owner_id;
    const lastMessageFromOther = [...messages].reverse().find(m => m.sender_id !== user.id);
    const receiverId = isOwner ? (lastMessageFromOther?.sender_id || null) : activeTrade.owner_id;
    const { error } = await supabase.from('messages').insert({
      trade_id: activeTrade.id,
      sender_id: user.id,
      receiver_id: receiverId,
      content: messageText
    });
    if (error) { console.error("Error sending message:", error.message); setNewMessage(messageText); }
    else { fetchMessages(activeTrade.id); }
  };

  return {
  searchTerm, setSearchTerm, selectedCard, setSelectedCard, trades, loading,
  activeFilters, showFilterModal, setShowFilterModal, showPostModal, setShowPostModal,
  postSearchTerm, setPostSearchTerm, postSearchResults, cardToOffer, setCardToOffer,
  lookingForText, setLookingForText, activeTrade, setActiveTrade, zoomedCard,
  categoryTypes, handleProtectedAction, toggleFilter, handleCardClick,
  handleOpenZoom, handleCloseZoom, handlePublishOffer, libraryResults, 
  messages, newMessage, setNewMessage, sendMessage, user,
  updateTradeStatus // <-- Añade esto aquí
};
};