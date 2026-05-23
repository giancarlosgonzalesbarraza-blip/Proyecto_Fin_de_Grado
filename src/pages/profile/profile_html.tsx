import React from 'react';
import { Camera, Save, Search, User, Disc, Shield, AlertTriangle, Layers, ChevronDown, ChevronUp, Ticket, Clock, Trash2, Users, FileText } from 'lucide-react';
import './Profile.css';
import Navbar from '../../components/common/navbar';

// Interfaces de tipado TypeScript para mejor robustez y autocompletado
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
}

interface ProfileHTMLProps {
    loading: boolean;
    isOwnProfile: boolean;
    isAdmin: boolean;
    targetId: string;
    username: string;
    avatarUrl: string;
    systemUsers: SystemUser[];
    whitelist: CardItem[];
    searchTerm: string;
    libraryResults: CardItem[];
    searchLoading: boolean;
    myOffers: MarketTrade[];
    completedTrades: MarketTrade[];
    publishedCards: MarketTrade[];
    selectedTradeContext: string | null;
    crmNotes: CrmNote[];
    newNote: string;
    userTickets: UserTicket[];
    ticketSubject: string;
    ticketDescription: string;
    ticketPriority: 'low' | 'medium' | 'high' | 'critical';
    hasActiveDisciplinaryWarning: boolean;
    isCrmMenuOpen: boolean;
    feedbackMsg: { text: string; type: 'success' | 'error' } | null;
    currentBgFile: string;
    bgPath: string;
    setUsername: (val: string) => void;
    setSearchTerm: (val: string) => void;
    setNewNote: (val: string) => void;
    setTicketSubject: (val: string) => void;
    setTicketDescription: (val: string) => void;
    setTicketPriority: (val: 'low' | 'medium' | 'high' | 'critical') => void;
    setIsCrmMenuOpen: (val: boolean) => void;
    setSelectedTradeContext: (val: string | null) => void;
    handleSaveProfile: () => void;
    handleImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
    handleModerateProfile: (field: 'username' | 'avatar') => void;
    addToWhitelist: (card: CardItem) => void;
    removeFromWhitelist: (cardId: string) => void;
    handleCancelOffer: (id: string) => void;
    handleDeleteFromHistory: (id: string) => void;
    handleAddCrmNote: () => void;
    handleCreateManualTicket: () => void;
    handleDeleteTicket: (id: string) => void;
    navigate: (path: string) => void;
}

export default function ProfileHTML({
    loading,
    isOwnProfile,
    isAdmin,
    targetId,
    username,
    avatarUrl,
    systemUsers,
    whitelist,
    searchTerm,
    libraryResults,
    searchLoading,
    myOffers,
    completedTrades,
    publishedCards,
    selectedTradeContext,
    crmNotes,
    newNote,
    userTickets,
    ticketSubject,
    ticketDescription,
    ticketPriority,
    hasActiveDisciplinaryWarning,
    isCrmMenuOpen,
    feedbackMsg,
    currentBgFile,
    bgPath,
    setUsername,
    setSearchTerm,
    setNewNote,
    setTicketSubject,
    setTicketDescription,
    setTicketPriority,
    setIsCrmMenuOpen,
    setSelectedTradeContext,
    handleSaveProfile,
    handleImageUpload,
    handleModerateProfile,
    addToWhitelist,
    removeFromWhitelist,
    handleCancelOffer,
    handleDeleteFromHistory,
    handleAddCrmNote,
    handleCreateManualTicket,
    handleDeleteTicket,
    navigate,
}: ProfileHTMLProps) {
    return (
        <div
            className="sd-layout-container"
            style={{
                paddingTop: '146px',
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${bgPath}${currentBgFile})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                minHeight: '100vh'
            }}
        >
            <Navbar />

            {feedbackMsg && (
                <div style={{ position: 'fixed', top: '20px', right: '20px', backgroundColor: feedbackMsg.type === 'success' ? '#10b981' : '#ef4444', color: '#fff', padding: '12px 24px', borderRadius: '6px', zIndex: 5000, fontWeight: 'bold', fontSize: '13px' }}>
                    {feedbackMsg.text}
                </div>
            )}

            {loading ? (
                <div className="sd-loading" style={{ color: '#fff', textAlign: 'center', marginTop: '40px' }}>
                    Cargando expediente...
                </div>
            ) : (
                <div className="sd-page-wrapper" style={{ maxWidth: '1600px', margin: '0 auto', padding: '0 20px' }}>

                    {/* ALERTA DISCIPLINARIA */}
                    {!isAdmin && hasActiveDisciplinaryWarning && (
                        <div style={{ background: 'linear-gradient(90deg, #b91c1c 0%, #7f1d1d 100%)', border: '1px solid #ef4444', color: '#fff', padding: '14px 20px', borderRadius: '8px', marginBottom: '18px', display: 'flex', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <Clock size={20} style={{ color: '#fca5a5' }} />
                                <div>
                                    <h4 style={{ margin: 0, fontSize: '13px', fontWeight: 'bold', color: '#fca5a5' }}>⚠️ NOTIFICACIÓN DISCIPLINARIA: Ventana de Ajuste de 24 Horas</h4>
                                    <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: '#f3f4f6' }}>
                                        Tu perfil se encuentra actualmente bajo revisión del staff. Realice los cambios necesarios antes del cese de actividades de la cuenta.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* GRID DE COLUMNAS */}
                    <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr 320px', gap: '24px', alignItems: 'start' }}>

                        {/* COLUMNA IZQUIERDA ADAPTATIVA */}
                        <aside style={{ background: '#11141a', border: '1px solid #222630', borderRadius: '8px', padding: '16px', maxHeight: '85vh', overflowY: 'auto' }}>
                            {isAdmin ? (
                                <>
                                    {/* SECCIÓN 1: ÍNDICE DE USUARIOS */}
                                    <h3 style={{ fontSize: '12px', color: '#3b82f6', fontWeight: 'bold', margin: '0 0 12px 0', display: 'flex', alignItems: 'center', gap: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                        <Users size={14} /> Índice de Usuarios ({systemUsers.length})
                                    </h3>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', maxHeight: '250px', overflowY: 'auto', marginBottom: '20px', paddingRight: '4px' }}>
                                        {systemUsers.map((u) => {
                                            const isSelected = u.id === targetId;
                                            return (
                                                <div
                                                    key={u.id}
                                                    onClick={() => navigate(`/profile/${u.id}`)}
                                                    style={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '10px',
                                                        padding: '8px',
                                                        borderRadius: '6px',
                                                        cursor: 'pointer',
                                                        backgroundColor: isSelected ? 'rgba(59, 130, 246, 0.15)' : 'transparent',
                                                        border: isSelected ? '1px solid #3b82f6' : '1px solid transparent',
                                                        transition: 'all 0.2s ease'
                                                    }}
                                                >
                                                    <img
                                                        src={u.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${u.username}`}
                                                        alt="avatar"
                                                        style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }}
                                                    />
                                                    <div style={{ flex: 1, overflow: 'hidden' }}>
                                                        <p style={{ margin: 0, fontSize: '12px', color: isSelected ? '#3b82f6' : '#fff', fontWeight: isSelected ? 'bold' : 'normal', textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                                                            {u.username || 'Sin nombre'}
                                                        </p>
                                                        <span style={{ fontSize: '9px', color: u.role === 'admin' ? '#ef4444' : '#666', display: 'block', textTransform: 'uppercase' }}>
                                                            {u.role}
                                                        </span>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    {/* SECCIÓN 2: FORMULARIO DE APERTURA DE TICKET */}
                                    <div style={{ background: 'rgba(255,255,255,0.01)', padding: '12px 0', borderTop: '1px solid #222630' }}>
                                        <h4 style={{ fontSize: '12px', color: '#f59e0b', margin: '0 0 10px 0', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                            <Ticket size={13} /> Apertura de Ticket Oficial
                                        </h4>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                            <input
                                                type="text"
                                                className="sd-input"
                                                placeholder="Asunto del caso..."
                                                value={ticketSubject}
                                                onChange={(e) => setTicketSubject(e.target.value)}
                                                style={{ fontSize: '12px', width: '100%' }}
                                            />
                                            <select
                                                value={ticketPriority}
                                                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setTicketPriority(e.target.value as 'low' | 'medium' | 'high' | 'critical')}
                                                style={{ background: '#11141a', color: '#fff', border: '1px solid #222630', borderRadius: '6px', padding: '0 8px', fontSize: '12px', height: '38px', width: '100%' }}
                                            >
                                                <option value="low">Prioridad: Baja</option>
                                                <option value="medium">Prioridad: Media</option>
                                                <option value="high">Prioridad: Alta</option>
                                                <option value="critical">Prioridad: Crítica (Alerta 24h)</option>
                                            </select>
                                            <textarea
                                                className="sd-input"
                                                placeholder="Detalles del reporte formal..."
                                                value={ticketDescription}
                                                onChange={(e) => setTicketDescription(e.target.value)}
                                                style={{ fontSize: '12px', minHeight: '60px', resize: 'vertical', padding: '10px', width: '100%' }}
                                            />
                                            <button className="sd-btn" onClick={handleCreateManualTicket} style={{ background: '#f59e0b', color: '#000', fontWeight: 'bold', fontSize: '11px', padding: '8px 12px', width: '100%', cursor: 'pointer' }}>
                                                Abrir Ticket Custom
                                            </button>
                                        </div>
                                    </div>

                                    {/* SECCIÓN 3: LISTADO DE TICKETS EN CURSO */}
                                    <div style={{ borderTop: '1px solid #222630', paddingTop: '12px', marginTop: '10px' }}>
                                        <h4 style={{ fontSize: '12px', color: '#f59e0b', margin: '0 0 8px 0', display: 'flex', alignItems: 'center', gap: '5px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                            <Ticket size={12} /> Tickets en Curso
                                        </h4>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '200px', overflowY: 'auto' }}>
                                            {userTickets.length === 0 ? (
                                                <p style={{ color: '#555', fontSize: '11px', margin: '5px 0' }}>No hay tickets en curso.</p>
                                            ) : (
                                                userTickets.map(ticket => (
                                                    <div key={ticket.id} style={{ display: 'flex', flexDirection: 'column', gap: '4px', background: 'rgba(255,255,255,0.02)', padding: '8px', borderRadius: '4px', border: '1px solid #222630', fontSize: '11px' }}>
                                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                            <span style={{ color: '#ddd', fontWeight: 'bold', textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden', maxWidth: '140px' }}>{ticket.subject}</span>
                                                            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                                                                <span style={{ padding: '2px 6px', borderRadius: '4px', background: ticket.priority === 'critical' ? '#ef4444' : '#f59e0b', color: '#fff', fontSize: '8px', fontWeight: 'bold' }}>
                                                                    {ticket.priority?.toUpperCase()}
                                                                </span>
                                                                {/* CORRECCIÓN: Botón añadido para consumir la función 'handleDeleteTicket' */}
                                                                <button
                                                                    onClick={() => handleDeleteTicket(ticket.id)}
                                                                    style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center' }}
                                                                    title="Eliminar ticket"
                                                                >
                                                                    <Trash2 size={12} />
                                                                </button>
                                                            </div>
                                                        </div>
                                                        <span style={{ color: '#777', fontSize: '10px', lineHeight: '1.2' }}>{ticket.description}</span>
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <>
                                    {/* VISTA PARA CUANDO NO ES ADMIN */}
                                    <h3 style={{ fontSize: '12px', color: '#ef4444', fontWeight: 'bold', margin: '0 0 12px 0', display: 'flex', alignItems: 'center', gap: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                        <FileText size={14} /> Notas de Moderación
                                    </h3>
                                    {crmNotes.length === 0 ? (
                                        <p style={{ color: '#555', fontSize: '11px', textAlign: 'center', margin: '20px 0' }}>Tu expediente está limpio de advertencias.</p>
                                    ) : (
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                            {crmNotes.map(note => (
                                                <div key={note.id} style={{ background: 'rgba(0,0,0,0.3)', padding: '10px', borderRadius: '6px', fontSize: '11px', borderLeft: '3px solid #ef4444' }}>
                                                    <p style={{ margin: '0 0 6px 0', color: '#fca5a5', lineHeight: '1.4' }}>{note.note}</p>
                                                    <span style={{ fontSize: '9px', color: '#666', display: 'block' }}>Emitido: {new Date(note.created_at).toLocaleDateString()}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </>
                            )}
                        </aside>

                        {/* COLUMNA CENTRAL */}
                        <main className="sd-left-panel" style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxHeight: '85vh', overflowY: 'auto', paddingRight: '6px' }}>

                            {/* CARD DE PERFIL */}
                            <section className="sd-box profile-mini-card">
                                <div className="sd-avatar-wrapper">
                                    <img src={avatarUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${targetId}`} alt="Avatar" className="sd-avatar-img" />
                                    {isOwnProfile && (
                                        <label className="sd-camera-overlay">
                                            <Camera size={14} />
                                            <input type="file" hidden accept="image/*" onChange={handleImageUpload} />
                                        </label>
                                    )}
                                </div>

                                <div className="sd-profile-details">
                                    <div className="sd-input-group">
                                        <span className="sd-label"><User size={14} /> Trainer:</span>
                                        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} disabled={!isOwnProfile} className="sd-input" />
                                        {isOwnProfile && (
                                            <button className="sd-btn sd-btn-success" onClick={handleSaveProfile}>
                                                <Save size={14} /> Save
                                            </button>
                                        )}
                                    </div>

                                    {!isOwnProfile && isAdmin && (
                                        <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                                            <button onClick={() => handleModerateProfile('username')} style={{ background: '#db2777', color: '#fff', border: 'none', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                <AlertTriangle size={12} /> Reset Name
                                            </button>
                                            <button onClick={() => handleModerateProfile('avatar')} style={{ background: '#7c3aed', color: '#fff', border: 'none', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                <Camera size={12} /> Reset Avatar
                                            </button>
                                        </div>
                                    )}
                                    <p className="sd-user-status" style={{ marginTop: '6px' }}>
                                        <Disc size={12} className="status-online" style={{ color: '#10b981', marginRight: '4px' }} />
                                        {isOwnProfile ? "Tu Cuenta Conectada" : "Visualizando Registro"}
                                    </p>
                                </div>
                            </section>

                            {/* BUSCADOR */}
                            {(isOwnProfile || isAdmin) && (
                                <section className="sd-box sd-search-section">
                                    <h3 className="sd-section-title">{isOwnProfile ? "Añadir a mis Deseos" : "Gestionar Deseos (Admin)"}</h3>
                                    <div className="sd-search-bar">
                                        <Search size={16} className="sd-search-icon" />
                                        <input type="text" placeholder="Buscar carta..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="sd-input sd-input-search" />
                                    </div>
                                    {searchTerm.length > 0 && (
                                        <div className="sd-results-container">
                                            <span style={{ fontSize: '11px', color: '#888', display: 'block', margin: '4px 0' }}>
                                                {searchLoading ? "Buscando..." : "Resultados:"}
                                            </span>
                                            <div className="sd-results-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px', padding: '10px 0' }}>
                                                {libraryResults.map(card => (
                                                    <div key={card.id} onClick={() => addToWhitelist(card)} style={{ cursor: 'pointer', borderRadius: '6px', overflow: 'hidden' }}>
                                                        <img src={card.image_url} alt={card.name} style={{ width: '100%', display: 'block' }} />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </section>
                            )}

                            {/* PUBLICACIONES DE MERCADO */}
                            <section className="sd-box">
                                <h3 className="sd-section-title" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    <Layers size={16} color="#3b82f6" />
                                    <span>Cartas Publicadas en el Mercado ({publishedCards.length})</span>
                                </h3>
                                {publishedCards.length === 0 ? (
                                    <p style={{ color: '#777', fontSize: '12px' }}>Sin publicaciones activas.</p>
                                ) : (
                                    <div>
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginTop: '10px' }}>
                                            {publishedCards.map(trade => (
                                                <div
                                                    key={trade.id}
                                                    onClick={() => setSelectedTradeContext(selectedTradeContext === trade.id ? null : trade.id)}
                                                    style={{
                                                        background: 'rgba(255,255,255,0.02)',
                                                        padding: '6px',
                                                        borderRadius: '6px',
                                                        border: selectedTradeContext === trade.id ? '1px solid #3b82f6' : '1px solid #2d3139',
                                                        textAlign: 'center',
                                                        cursor: 'pointer',
                                                        transition: 'all 0.2s'
                                                    }}
                                                >
                                                    <img src={trade.cards_library?.image_url} alt="Card" style={{ width: '100%', borderRadius: '4px' }} />
                                                    <span style={{ fontSize: '10px', color: '#3b82f6', display: 'block', marginTop: '4px' }}>Ver contexto</span>
                                                </div>
                                            ))}
                                        </div>

                                        {/* CONTEXTO DEL INTERCAMBIO */}
                                        {publishedCards.map(trade => {
                                            if (selectedTradeContext !== trade.id) return null;
                                            return (
                                                <div key={`context-${trade.id}`} style={{ marginTop: '12px', padding: '12px', background: '#161920', border: '1px solid #3b82f6', borderRadius: '6px' }}>
                                                    <h4 style={{ margin: '0 0 6px 0', fontSize: '12px', color: '#3b82f6', fontWeight: 'bold' }}>📄 CONTEXTO DEL TRADE ({trade.cards_library?.name})</h4>
                                                    <p style={{ margin: '0 0 8px 0', fontSize: '12px', color: '#fff' }}>
                                                        <strong>Busca:</strong> {trade.looking_for_text || "No especificado (Abierto a ofertas)"}
                                                    </p>
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: '#666' }}>
                                                        <span><strong>Estado:</strong> {trade.status?.toUpperCase()}</span>
                                                        <span><strong>Publicado el:</strong> {new Date(trade.created_at).toLocaleString()}</span>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </section>

                            {/* INTERCAMBIOS */}
                            <section className="sd-box sd-trades-management">
                                <h3 className="sd-section-title">Ofertas de Intercambio Enviadas</h3>
                                {myOffers.length === 0 ? (
                                    <p style={{ color: '#777', fontSize: '12px' }}>No hay ofertas activas.</p>
                                ) : (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                        {myOffers.map(trade => (
                                            <div key={trade.id} style={{ display: 'flex', alignItems: 'center', gap: '14px', background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '6px', border: '1px solid #383b42' }}>
                                                <img src={trade.cards_library?.image_url} alt="Card" style={{ width: '45px' }} />
                                                <div style={{ flex: 1 }}>
                                                    <p style={{ margin: 0, fontSize: '12px' }}>Hacia: {trade.owner_name}</p>
                                                </div>
                                                {isOwnProfile && <button onClick={() => handleCancelOffer(trade.id)} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer' }}>Retirar</button>}
                                            </div>
                                        ))}
                                    </div>
                                )}

                                <hr style={{ border: '0', borderTop: '1px solid #383b42', margin: '20px 0' }} />

                                <h3 className="sd-section-title">Historial Completo</h3>
                                {completedTrades.length === 0 ? (
                                    <p style={{ color: '#777', fontSize: '12px' }}>Sin transacciones pasadas.</p>
                                ) : (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        {completedTrades.map(trade => (
                                            <div key={trade.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(16,185,129,0.02)', padding: '8px 12px', borderRadius: '6px', border: '1px solid #10b981' }}>
                                                <div style={{ fontSize: '12px', color: '#fff' }}>
                                                    🏁 Trato finalizado • <span style={{ color: '#a7f3d0' }}>{trade.cards_library?.name}</span>
                                                </div>
                                                {isAdmin && (
                                                    <button onClick={() => handleDeleteFromHistory(trade.id)} style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                                                        <Trash2 size={13} />
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </section>

                            {/* PANEL DE CONTROL CRM REDUCIDO */}
                            {isAdmin && (
                                <section className="sd-box crm-staff-section" style={{ border: '1px dashed #3b82f6', background: 'rgba(59, 130, 246, 0.02)', borderRadius: '8px', padding: 0, overflow: 'hidden' }}>
                                    <div onClick={() => setIsCrmMenuOpen(!isCrmMenuOpen)} style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', background: 'rgba(59, 130, 246, 0.08)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <Shield size={16} color="#3b82f6" />
                                            <span style={{ color: '#93c5fd', fontWeight: 'bold', fontSize: '13px' }}>
                                                Módulo de Expedición e Historial CRM ({crmNotes.length})
                                            </span>
                                        </div>
                                        {isCrmMenuOpen ? <ChevronUp size={16} color="#93c5fd" /> : <ChevronDown size={16} color="#93c5fd" />}
                                    </div>

                                    {isCrmMenuOpen && (
                                        <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '16px' }}>

                                            {/* TEXTO DIRECTO / AVISO AUTOMÁTICO */}
                                            <div style={{ background: 'rgba(255,255,255,0.01)', padding: '12px', borderRadius: '6px', border: '1px solid #222630' }}>
                                                <h4 style={{ fontSize: '12px', color: '#3b82f6', margin: '0 0 4px 0', fontWeight: 'bold' }}>Enviar Aviso con Alerta Automática de 24h</h4>
                                                <p style={{ margin: '0 0 8px 0', fontSize: '11px', color: '#666' }}>Escribir aquí guardará una nota y abrirá inmediatamente un Ticket de Prioridad Crítica visible para el usuario.</p>
                                                <div style={{ display: 'flex', gap: '8px' }}>
                                                    <input
                                                        type="text"
                                                        className="sd-input"
                                                        placeholder="Ej: Modifica tus cartas falsas o suspenderemos la cuenta..."
                                                        value={newNote}
                                                        onChange={(e) => setNewNote(e.target.value)}
                                                        style={{ flex: 1, fontSize: '12px' }}
                                                    />
                                                    <button className="sd-btn" onClick={handleAddCrmNote} style={{ background: '#3b82f6', color: '#fff', fontSize: '12px', padding: '0 16px' }}>
                                                        Enviar Alerta
                                                    </button>
                                                </div>
                                            </div>

                                            {/* HISTORIAL CRM INTERNO */}
                                            <div>
                                                <h4 style={{ fontSize: '12px', color: '#93c5fd', margin: '0 0 8px 0' }}>Expediente Histórico del CRM</h4>
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                                    {crmNotes.map(note => (
                                                        <div key={note.id} style={{ background: 'rgba(0,0,0,0.2)', padding: '8px', borderRadius: '4px', borderLeft: '3px solid #3b82f6', fontSize: '11px' }}>
                                                            <p style={{ margin: '0 0 4px 0', color: '#ddd' }}>"{note.note}"</p>
                                                            <span style={{ color: '#555' }}>Por: {note.author?.username || 'Staff'}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                        </div>
                                    )}
                                </section>
                            )}
                        </main>

                        {/* COLUMNA DERECHA: WHITELIST */}
                        <aside className="sd-right-sidebar">
                            <div className="sd-sidebar-header">
                                <h4>ACTIVE WISHES ({whitelist.length})</h4>
                            </div>
                            <div className="sd-sidebar-content">
                                <div className="sd-whitelist-grid">
                                    {whitelist.map(card => (
                                        <div key={card.id} className="sd-card-item" style={{ position: 'relative' }}>
                                            <img src={card.image_url} alt={card.name} className="sd-card-img" />
                                            <div className="sd-card-overlay">
                                                <button
                                                    style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'rgba(0,0,0,0.6)', border: 'none', padding: '8px', borderRadius: '50%', cursor: 'pointer' }}
                                                    onClick={() => removeFromWhitelist(card.id)}
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><path d="M18 6 6 18M6 6l12 12" /></svg>
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </aside>

                    </div>
                </div>
            )}
        </div>
    );
}