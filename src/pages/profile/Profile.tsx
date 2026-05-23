import React, { useEffect, useState, useCallback } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { useNavigate, useParams } from 'react-router-dom';
import ProfileHTML from './profile_html';

const BG_STORAGE_KEY = 'deckbuilder-pref-bg';

interface SystemUser {
  id: string;
  username: string;
  avatar_url?: string;
  role: string;
}

interface CardItem {
  id: string;
  name: string;
  image_url: string;
}

interface MarketTrade {
  id: string;
  cards_library?: CardItem;
  looking_for_text?: string;
  status?: string;
  created_at: string;
  owner_name?: string;
}

interface CrmNote {
  id: string;
  note: string;
  created_at: string;
  author?: {
    username: string;
  };
}

interface UserTicket {
  id: string;
  subject: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status?: string;
}

export default function ProfilePage() {
  const navigate = useNavigate();
  const { id: urlUserId } = useParams();

  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [isOwnProfile, setIsOwnProfile] = useState(true);
  const [targetId, setTargetId] = useState<string>('');

  const [username, setUsername] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [systemUsers, setSystemUsers] = useState<SystemUser[]>([]);

  const [whitelist, setWhitelist] = useState<CardItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [libraryResults, setLibraryResults] = useState<CardItem[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);

  const [myOffers, setMyOffers] = useState<MarketTrade[]>([]);
  const [completedTrades, setCompletedTrades] = useState<MarketTrade[]>([]);
  const [publishedCards, setPublishedCards] = useState<MarketTrade[]>([]);

  const [selectedTradeContext, setSelectedTradeContext] = useState<string | null>(null);

  const [isAdmin, setIsAdmin] = useState(false);
  const [crmNotes, setCrmNotes] = useState<CrmNote[]>([]);
  const [newNote, setNewNote] = useState('');
  const [userTickets, setUserTickets] = useState<UserTicket[]>([]);

  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketDescription, setTicketDescription] = useState('');
  const [ticketPriority, setTicketPriority] = useState<'low' | 'medium' | 'high' | 'critical'>('medium');

  const [hasActiveDisciplinaryWarning, setHasActiveDisciplinaryWarning] = useState(false);
  const [isCrmMenuOpen, setIsCrmMenuOpen] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const [currentBgFile] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const savedBg = localStorage.getItem(BG_STORAGE_KEY);
      return savedBg || 'fondo4.jpg';
    }
    return 'fondo4.jpg';
  });

  const bgPath = '../../public-images/ui/backgrounds/';

  const showFeedback = (text: string, type: 'success' | 'error' = 'success') => {
    setFeedbackMsg({ text, type });
    setTimeout(() => setFeedbackMsg(null), 4000);
  };

  const formatCrmNotes = (rawNotes: any[] | null): CrmNote[] => {
    if (!rawNotes) return [];
    return rawNotes.map(n => {
      const rawAuthor = n.author;
      const cleanAuthor = Array.isArray(rawAuthor) ? rawAuthor[0] : rawAuthor;
      return {
        id: n.id,
        note: n.note,
        created_at: n.created_at,
        author: cleanAuthor ? { username: cleanAuthor.username } : undefined
      };
    });
  };

  const fetchFullProfile = useCallback(async (targetUserId: string, currentSessionUserId: string) => {
    try {
      setLoading(true);
      const own = targetUserId === currentSessionUserId;
      setIsOwnProfile(own);
      setTargetId(targetUserId);

      // 1. Obtener datos del perfil solicitado
      const { data: prof, error: profError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', targetUserId)
        .maybeSingle();

      if (profError) throw profError;
      if (prof) {
        setUsername(prof.username || '');
        setAvatarUrl(prof.avatar_url || '');
      }

      // 2. Comprobar privilegios de Staff
      const { data: currentUserProf } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', currentSessionUserId)
        .single();

      const staffPrivileges = currentUserProf?.role === 'admin' || currentUserProf?.role === 'moderator';
      setIsAdmin(staffPrivileges);

      if (staffPrivileges) {
        const { data: allUsers } = await supabase
          .from('profiles')
          .select('id, username, role, avatar_url')
          .order('username', { ascending: true });
        setSystemUsers(allUsers || []);

        const { data: notes } = await supabase
          .from('crm_user_notes')
          .select('id, note, created_at, author:author_staff_id(username)')
          .eq('target_user_id', targetUserId)
          .order('created_at', { ascending: false });
        setCrmNotes(formatCrmNotes(notes));

        const { data: tickets } = await supabase
          .from('crm_tickets')
          .select('id, subject, description, priority, status')
          .eq('assigned_to', targetUserId)
          .order('created_at', { ascending: false });
        setUserTickets(tickets || []);
        setHasActiveDisciplinaryWarning(false);

      } else {
        const { data: publicNotes } = await supabase
          .from('crm_user_notes')
          .select('id, note, created_at, author:author_staff_id(username)')
          .eq('target_user_id', targetUserId)
          .order('created_at', { ascending: false });
        setCrmNotes(formatCrmNotes(publicNotes));

        const { data: standardTickets } = await supabase
          .from('crm_tickets')
          .select('id, subject, description, priority, status')
          .eq('assigned_to', targetUserId)
          .order('created_at', { ascending: false });
        setUserTickets(standardTickets || []);

        const hasCritical = standardTickets?.some(
          t => t.priority === 'critical' && ['open', 'in_progress'].includes(t.status || '')
        );
        setHasActiveDisciplinaryWarning(!!hasCritical);
      }

      // 3. Cargar Whitelist
      const { data: wlData, error: wlError } = await supabase
        .from('user_whitelist')
        .select('list')
        .eq('user_id', targetUserId)
        .maybeSingle();

      if (wlError) throw wlError;
      setWhitelist(wlData && Array.isArray(wlData.list) ? wlData.list : []);

    } catch (err) {
      console.error("Error al cargar el perfil y módulos CRM:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchUserTrades = useCallback(async (targetUserId: string) => {
    try {
      const { data: offers } = await supabase
        .from('trades')
        .select('*, cards_library(name, image_url)')
        .eq('interested_id', targetUserId)
        .in('status', ['open', 'pending']);
      setMyOffers(offers || []);

      const { data: completed } = await supabase
        .from('trades')
        .select('*, cards_library(name, image_url)')
        .eq('status', 'completed')
        .or(`owner_id.eq.${targetUserId},interested_id.eq.${targetUserId}`);
      setCompletedTrades(completed || []);

      const { data: published } = await supabase
        .from('trades')
        .select('*, cards_library(name, image_url)')
        .eq('owner_id', targetUserId)
        .eq('status', 'open');
      setPublishedCards(published || []);
    } catch (err) {
      console.error("Error al cargar trades:", err);
    }
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate('/login');
      } else {
        setCurrentUser(session.user);
        const activeId = urlUserId || session.user.id;
        fetchFullProfile(activeId, session.user.id);
        fetchUserTrades(activeId);
      }
    });
  }, [navigate, urlUserId, fetchFullProfile, fetchUserTrades]);

  const handleAddCrmNote = async () => {
    if (!newNote.trim() || !currentUser) return;
    const realTargetUserId = urlUserId || currentUser.id;

    try {
      const { data: ticketData, error: ticketError } = await supabase
        .from('crm_tickets')
        .insert({
          reporter_id: currentUser.id,
          assigned_to: realTargetUserId,
          subject: '⚠️ ADVERTENCIA ADMINISTRATIVA: Ajuste de 24 Horas',
          description: newNote.trim(),
          status: 'open',
          priority: 'critical'
        })
        .select('id')
        .single();

      if (ticketError) throw new Error("Error al insertar en crm_tickets: " + ticketError.message);
      if (!ticketData) throw new Error("No se retornaron datos del ticket creado.");

      const nuevoTicketId = ticketData.id;

      const { error: noteError } = await supabase
        .from('crm_user_notes')
        .insert({
          target_user_id: realTargetUserId,
          author_staff_id: currentUser.id,
          note: newNote.trim(),
          ticket_id: nuevoTicketId
        });

      if (noteError) throw new Error("Error al insertar en crm_user_notes: " + noteError.message);

      setNewNote('');
      showFeedback("Aviso enviado y Ticket Disciplinario activado.");

      const { data: notes } = await supabase
        .from('crm_user_notes')
        .select('id, note, created_at, author:author_staff_id(username)')
        .eq('target_user_id', realTargetUserId)
        .order('created_at', { ascending: false });
      setCrmNotes(formatCrmNotes(notes));

      const { data: tickets } = await supabase
        .from('crm_tickets')
        .select('id, subject, description, priority, status')
        .eq('assigned_to', realTargetUserId)
        .order('created_at', { ascending: false });
      setUserTickets(tickets || []);

    } catch (err: any) {
      console.error(err);
      showFeedback(err.message, "error");
    }
  };

  const handleCreateManualTicket = async () => {
    if (!ticketSubject.trim() || !ticketDescription.trim() || !currentUser) {
      showFeedback("Por favor, rellena el asunto y la descripción.", "error");
      return;
    }
    const realTargetUserId = urlUserId || currentUser.id;

    try {
      const { data: manualTicketData, error: ticketError } = await supabase
        .from('crm_tickets')
        .insert({
          reporter_id: currentUser.id,
          assigned_to: realTargetUserId,
          subject: ticketSubject.trim(),
          description: ticketDescription.trim(),
          status: 'open',
          priority: ticketPriority
        })
        .select('id')
        .single();

      if (ticketError) throw ticketError;

      if (manualTicketData) {
        await supabase.from('crm_user_notes').insert({
          target_user_id: realTargetUserId,
          author_staff_id: currentUser.id,
          note: `[Ticket Oficial Abierto - Asunto: ${ticketSubject.trim()}]`,
          ticket_id: manualTicketData.id
        });
      }

      setTicketSubject('');
      setTicketDescription('');
      showFeedback(`Ticket oficial (${ticketPriority.toUpperCase()}) guardado correctamente.`);

      const { data: notes } = await supabase
        .from('crm_user_notes')
        .select('id, note, created_at, author:author_staff_id(username)')
        .eq('target_user_id', realTargetUserId)
        .order('created_at', { ascending: false });
      setCrmNotes(formatCrmNotes(notes));

      const { data: tickets } = await supabase
        .from('crm_tickets')
        .select('id, subject, description, priority, status')
        .eq('assigned_to', realTargetUserId)
        .order('created_at', { ascending: false });
      setUserTickets(tickets || []);

    } catch (err: any) {
      showFeedback("Error al escribir ticket en DB: " + err.message, "error");
    }
  };

  // 🔥 NUEVA FUNCIÓN: Eliminar Ticket (Borra el ticket y Postgres limpia la nota sola en Cascada)
  const handleDeleteTicket = async (ticketId: string) => {
    if (!isAdmin) return; // Protección extra a nivel de función de React
    const realTargetUserId = urlUserId || currentUser?.id;

    try {
      const { error } = await supabase
        .from('crm_tickets')
        .delete()
        .eq('id', ticketId);

      if (error) throw error;

      showFeedback("Ticket y su registro de historial eliminados correctamente.");

      // Forzar recarga inmediata de ambos paneles para reflejar la desaparición en Cascada
      const { data: notes } = await supabase
        .from('crm_user_notes')
        .select('id, note, created_at, author:author_staff_id(username)')
        .eq('target_user_id', realTargetUserId)
        .order('created_at', { ascending: false });
      setCrmNotes(formatCrmNotes(notes));

      const { data: tickets } = await supabase
        .from('crm_tickets')
        .select('id, subject, description, priority, status')
        .eq('assigned_to', realTargetUserId)
        .order('created_at', { ascending: false });
      setUserTickets(tickets || []);

    } catch (err: any) {
      showFeedback("Error al eliminar el ticket: " + err.message, "error");
    }
  };

  const handleModerateProfile = async (field: 'username' | 'avatar') => {
    if (!currentUser) return;
    const realTargetUserId = urlUserId || currentUser.id;

    try {
      const updates: any = {};
      let logMessage = '';
      let ticketSubjectLine = '';

      if (field === 'username') {
        updates.username = 'Trainer_Inapropiado_' + Math.floor(Math.random() * 1000);
        logMessage = `Nombre de usuario inadecuado restablecido por seguridad por el staff.`;
        ticketSubjectLine = '⚠️ REORGANIZACIÓN: Nombre de usuario inapropiado';
        setUsername(updates.username);
      }
      if (field === 'avatar') {
        updates.avatar_url = `https://api.dicebear.com/7.x/initials/svg?seed=Reset`;
        logMessage = `Imagen de avatar inapropiada eliminada y restablecida a estado inicial.`;
        ticketSubjectLine = '⚠️ REORGANIZACIÓN: Imagen de perfil inapropiada';
        setAvatarUrl(updates.avatar_url);
      }

      const { error: updateError } = await supabase.from('profiles').update(updates).eq('id', realTargetUserId);
      if (updateError) throw updateError;

      const { data: automaticTicket, error: ticketError } = await supabase
        .from('crm_tickets')
        .insert({
          reporter_id: currentUser.id,
          assigned_to: realTargetUserId,
          subject: ticketSubjectLine,
          description: `${logMessage} Dispones de un plazo de 24 horas para establecer datos conformes a los términos de servicio.`,
          status: 'open',
          priority: 'critical'
        })
        .select('id')
        .single();

      if (ticketError) throw ticketError;

      if (automaticTicket) {
        await supabase.from('crm_user_notes').insert({
          target_user_id: realTargetUserId,
          author_staff_id: currentUser.id,
          note: logMessage,
          ticket_id: automaticTicket.id
        });
      }

      showFeedback(`Moderación aplicada. Ticket crítico generado automáticamente.`, 'success');

      const { data: notes } = await supabase
        .from('crm_user_notes')
        .select('id, note, created_at, author:author_staff_id(username)')
        .eq('target_user_id', realTargetUserId)
        .order('created_at', { ascending: false });
      setCrmNotes(formatCrmNotes(notes));

      const { data: tickets } = await supabase
        .from('crm_tickets')
        .select('id, subject, description, priority, status')
        .eq('assigned_to', realTargetUserId)
        .order('created_at', { ascending: false });
      setUserTickets(tickets || []);

    } catch (err: any) {
      showFeedback("Error en moderación automática: " + err.message, 'error');
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !currentUser) return;
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${currentUser.id}/${Date.now()}.${fileExt}`;
      const { error: uploadError } = await supabase.storage.from('avatars').upload(fileName, file, { upsert: true });
      if (uploadError) throw uploadError;
      const { data: { publicUrl } } = supabase.storage.from('avatars').getPublicUrl(fileName);
      await supabase.from('profiles').update({ avatar_url: publicUrl }).eq('id', currentUser.id);
      setAvatarUrl(publicUrl);
      showFeedback("¡Avatar actualizado!");
    } catch (err: any) { showFeedback(err.message, 'error'); }
  };

  const searchCards = useCallback(async (text: string) => {
    const cleanText = text.trim();
    if (!cleanText) { setLibraryResults([]); return; }
    setSearchLoading(true);
    try {
      const { data, error } = await supabase.from('cards_library').select('*').ilike('name', `%${cleanText}%`).limit(15);
      if (error) throw error;
      setLibraryResults(data || []);
    } catch (err) { console.error(err); } finally { setSearchLoading(false); }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => { searchCards(searchTerm); }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm, searchCards]);

  const handleSaveProfile = async () => {
    if (!currentUser) return;
    const { error } = await supabase.from('profiles').update({ username }).eq('id', currentUser.id);
    if (error) showFeedback("Error al guardar.", 'error');
    else showFeedback("¡Nombre actualizado!");
  };

  const addToWhitelist = async (card: any) => {
    if (whitelist.some(c => c.id === card.id)) { showFeedback("Ya está en tus deseos", 'error'); return; }
    const updatedList = [...whitelist, card];
    const { error } = await supabase.from('user_whitelist').upsert({ user_id: targetId, list: updatedList }, { onConflict: 'user_id' });
    if (error) showFeedback(error.message, 'error');
    else { setWhitelist(updatedList); setSearchTerm(''); setLibraryResults([]); showFeedback(`¡Añadida!`); }
  };

  const removeFromWhitelist = async (cardId: string) => {
    const updatedList = whitelist.filter(c => c.id !== cardId);
    const { error } = await supabase.from('user_whitelist').upsert({ user_id: targetId, list: updatedList }, { onConflict: 'user_id' });
    if (!error) setWhitelist(updatedList);
  };

  const handleCancelOffer = async (tradeId: string) => {
    try {
      await supabase.from('trades').update({ interested_id: null, status: 'open' }).eq('id', tradeId);
      showFeedback("Oferta retirada");
      fetchUserTrades(targetId);
    } catch (err: any) { showFeedback(err.message, "error"); }
  };

  const handleDeleteFromHistory = async (tradeId: string) => {
    try {
      await supabase.from('trades').delete().eq('id', tradeId);
      showFeedback("Registro eliminado del historial");
      fetchUserTrades(targetId);
    } catch (err: any) { showFeedback(err.message, "error"); }
  };

  return (
    <ProfileHTML
      loading={loading}
      isOwnProfile={isOwnProfile}
      isAdmin={isAdmin}
      targetId={targetId}
      username={username}
      avatarUrl={avatarUrl}
      systemUsers={systemUsers}
      whitelist={whitelist}
      searchTerm={searchTerm}
      libraryResults={libraryResults}
      searchLoading={searchLoading}
      myOffers={myOffers}
      completedTrades={completedTrades}
      publishedCards={publishedCards}
      selectedTradeContext={selectedTradeContext}
      crmNotes={crmNotes}
      newNote={newNote}
      userTickets={userTickets}
      ticketSubject={ticketSubject}
      ticketDescription={ticketDescription}
      ticketPriority={ticketPriority}
      hasActiveDisciplinaryWarning={hasActiveDisciplinaryWarning}
      isCrmMenuOpen={isCrmMenuOpen}
      feedbackMsg={feedbackMsg}
      currentBgFile={currentBgFile}
      bgPath={bgPath}
      setUsername={setUsername}
      setSearchTerm={setSearchTerm}
      setNewNote={setNewNote}
      setTicketSubject={setTicketSubject}
      setTicketDescription={setTicketDescription}
      setTicketPriority={setTicketPriority}
      setIsCrmMenuOpen={setIsCrmMenuOpen}
      setSelectedTradeContext={setSelectedTradeContext}
      handleSaveProfile={handleSaveProfile}
      handleImageUpload={handleImageUpload}
      handleModerateProfile={handleModerateProfile}
      addToWhitelist={addToWhitelist}
      removeFromWhitelist={removeFromWhitelist}
      handleCancelOffer={handleCancelOffer}
      handleDeleteFromHistory={handleDeleteFromHistory}
      handleAddCrmNote={handleAddCrmNote}
      handleCreateManualTicket={handleCreateManualTicket}
      handleDeleteTicket={handleDeleteTicket} // Transmitido con éxito al HTML
      navigate={navigate}
    />
  );
}