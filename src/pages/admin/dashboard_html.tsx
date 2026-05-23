import Navbar from '../../components/common/navbar';
import './dashboard.css';
import {
    ShieldAlert, Users, ArrowLeftRight, CheckCircle2,
    Search, UserMinus, UserCheck, ChevronLeft, ChevronRight,
    Flame, Shield, ShieldX, ScrollText, Calendar
} from 'lucide-react';

interface AdminDashboardHTMLProps {
    currentAdmin: any;
    activeTab: 'metrics' | 'users' | 'trades' | 'logs';
    setActiveTab: (tab: 'metrics' | 'users' | 'trades' | 'logs') => void;
    metrics: { totalUsers: number, activeTrades: number, completedTrades: number };
    maintenanceMode: boolean;
    loading: boolean;
    users: any[];
    userSearch: string;
    setUserSearch: (val: string) => void;
    userPage: number;
    setUserPage: (page: number) => void;
    totalUserPages: number;
    trades: any[];
    tradeSearch: string;
    setTradeSearch: (val: string) => void;
    tradePage: number;
    setTradePage: (page: number) => void;
    totalTradePages: number;
    logs: any[];
    handleToggleBan: (user: any) => void;
    handleRoleChange: (user: any, role: 'user' | 'moderator') => void;
    handleDeleteTrade: (id: string) => void;
    handleTogglePanicButton: () => void;
}

export default function AdminDashboardHTML({
    currentAdmin, activeTab, setActiveTab, metrics, maintenanceMode, loading,
    users, userSearch, setUserSearch, userPage, setUserPage, totalUserPages,
    trades, tradeSearch, setTradeSearch, tradePage, setTradePage, totalTradePages,
    logs, handleToggleBan, handleRoleChange, handleDeleteTrade, handleTogglePanicButton
}: AdminDashboardHTMLProps) {
    return (
        <div className="crm-container">
            <Navbar />

            <div className="crm-content-wrapper">

                {/* Cabecera del CRM con Botón de Pánico Integrado si eres Admin */}
                <div className="crm-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                    <div>
                        <div className="crm-header-title-box">
                            <ShieldAlert size={28} color="#45a29e" />
                            <h1 className="crm-title">Panel Administrativo — {currentAdmin?.role?.toUpperCase()}</h1>
                        </div>
                        <p className="crm-subtitle">Sesión activa de control: <strong style={{ color: '#45a29e' }}>@{currentAdmin?.username}</strong></p>
                    </div>

                    {currentAdmin?.role === 'admin' && (
                        <button
                            onClick={handleTogglePanicButton}
                            style={{
                                backgroundColor: maintenanceMode ? '#ff4a4a' : 'rgba(255, 74, 74, 0.08)',
                                border: '2px solid #ff4a4a',
                                color: maintenanceMode ? '#fff' : '#ff4a4a',
                                padding: '10px 20px',
                                borderRadius: '6px',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                boxShadow: maintenanceMode ? '0 0 15px rgba(255,74,74,0.4)' : 'none',
                                transition: 'all 0.2s ease'
                            }}
                        >
                            <Flame size={16} />
                            {maintenanceMode ? 'SISTEMA CONGELADO (MANTENIMIENTO)' : 'BOTÓN DE PÁNICO (CRISIS)'}
                        </button>
                    )}
                </div>

                {/* Pestañas de Navegación */}
                <div className="crm-tab-container">
                    <button onClick={() => setActiveTab('metrics')} className={`crm-tab-button ${activeTab === 'metrics' ? 'active' : ''}`}>Análisis & KPIs</button>
                    <button onClick={() => setActiveTab('users')} className={`crm-tab-button ${activeTab === 'users' ? 'active' : ''}`}>Gestión de Usuarios & Privilegios</button>
                    <button onClick={() => setActiveTab('trades')} className={`crm-tab-button ${activeTab === 'trades' ? 'active' : ''}`}>Moderación de Trades</button>
                    <button onClick={() => setActiveTab('logs')} className={`crm-tab-button ${activeTab === 'logs' ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><ScrollText size={14} /> Logs Operativos</button>
                </div>

                {loading && <div className="crm-loading-toast">Sincronizando con base de datos cloud...</div>}

                {/* PESTAÑA 1: PANEL DE MÉTRICAS */}
                {activeTab === 'metrics' && (
                    <div className="crm-metrics-grid">
                        <div className="crm-metric-card">
                            <div className="crm-metric-icon-box"><Users size={24} color="#45a29e" /></div>
                            <div>
                                <p className="crm-metric-label">Entrenadores Registrados</p>
                                <p className="crm-metric-value">{metrics.totalUsers}</p>
                            </div>
                        </div>
                        <div className="crm-metric-card">
                            <div className="crm-metric-icon-box"><ArrowLeftRight size={24} color="#ffb03a" /></div>
                            <div>
                                <p className="crm-metric-label">Ofertas Activas Públicas</p>
                                <p className="crm-metric-value">{metrics.activeTrades}</p>
                            </div>
                        </div>
                        <div className="crm-metric-card">
                            <div className="crm-metric-icon-box"><CheckCircle2 size={24} color="#00ff88" /></div>
                            <div>
                                <p className="crm-metric-label">Intercambios Finalizados</p>
                                <p className="crm-metric-value">{metrics.completedTrades}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* PESTAÑA 2: CONTROL DE USUARIOS Y PRIVILEGIOS */}
                {activeTab === 'users' && (
                    <div className="crm-panel-card">
                        <div className="crm-search-wrapper">
                            <Search size={18} color="#666" style={{ marginRight: '8px' }} />
                            <input type="text" placeholder="Buscar entrenador por username..." value={userSearch} onChange={(e) => setUserSearch(e.target.value)} className="crm-search-input" />
                        </div>

                        <div className="crm-table-container">
                            <table className="crm-table">
                                <thead>
                                    <tr className="crm-th-row">
                                        <th className="crm-th">Identificador Único</th>
                                        <th className="crm-th">Entrenador</th>
                                        <th className="crm-th">Rol de Cuenta</th>
                                        <th className="crm-th">Estado Operativo</th>
                                        <th className="crm-th text-right">Acción Directa</th>
                                        <th className="crm-th text-right">Jerarquía Interna</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map(u => {
                                        const isSelf = u.id === currentAdmin?.id;
                                        const isTargetAdmin = u.role === 'admin';
                                        const isTargetMod = u.role === 'moderator';
                                        const cannotBeModerated = isTargetAdmin || (currentAdmin?.role === 'moderator' && isTargetMod) || isSelf;

                                        return (
                                            <tr key={u.id} className="crm-tr">
                                                <td className="crm-td-id">{u.id}</td>
                                                <td className="crm-td-name" style={{ color: isTargetAdmin ? '#ffb03a' : isTargetMod ? '#45a29e' : '#fff' }}>
                                                    @{u.username || 'anonimo'} {isSelf && '(Tú)'}
                                                </td>
                                                <td className="crm-td"><span className="crm-badge-role">{u.role.toUpperCase()}</span></td>
                                                <td className="crm-td">
                                                    <span className={u.state === 'active' ? 'crm-status-active' : 'crm-status-banned'}>
                                                        {(u.state || 'active').toUpperCase()}
                                                    </span>
                                                </td>

                                                {/* BAN / ACCESO */}
                                                <td className="crm-td text-right">
                                                    {!cannotBeModerated ? (
                                                        <button onClick={() => handleToggleBan(u)} className={u.state === 'banned' ? 'crm-btn-unban' : 'crm-btn-ban'}>
                                                            {u.state === 'banned' ? <UserCheck size={14} style={{ marginRight: '4px' }} /> : <UserMinus size={14} style={{ marginRight: '4px' }} />}
                                                            {u.state === 'banned' ? 'INDULTAR' : 'BANEAR'}
                                                        </button>
                                                    ) : (
                                                        <span style={{ color: '#444', fontSize: '12px', fontStyle: 'italic' }}>Cuenta Inmune</span>
                                                    )}
                                                </td>

                                                {/* OTORGAMIENTO PRIVILEGIOS DE RANGO */}
                                                <td className="crm-td text-right">
                                                    {currentAdmin?.role === 'admin' && !isSelf ? (
                                                        u.role === 'user' ? (
                                                            <button onClick={() => handleRoleChange(u, 'moderator')} className="crm-btn-unban" style={{ borderColor: '#45a29e', color: '#45a29e' }}>
                                                                <Shield size={12} style={{ marginRight: '4px' }} /> ASCENDER MOD
                                                            </button>
                                                        ) : u.role === 'moderator' ? (
                                                            <button onClick={() => handleRoleChange(u, 'user')} className="crm-btn-ban" style={{ borderColor: 'rgba(255,74,74,0.4)' }}>
                                                                <ShieldX size={12} style={{ marginRight: '4px' }} /> DEGRADAR A USER
                                                            </button>
                                                        ) : <span style={{ color: '#555', fontSize: '12px' }}>Root Master</span>
                                                    ) : (
                                                        <span style={{ color: '#333', fontSize: '11px' }}>Sin Permisos</span>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        <div className="crm-pagination">
                            <button disabled={userPage === 1} onClick={() => setUserPage(userPage - 1)} className="crm-page-btn"><ChevronLeft size={16} /></button>
                            <span className="crm-page-indicator">Página {userPage} de {totalUserPages}</span>
                            <button disabled={userPage === totalUserPages} onClick={() => setUserPage(userPage + 1)} className="crm-page-btn"><ChevronRight size={16} /></button>
                        </div>
                    </div>
                )}

                {/* PESTAÑA 3: MODERACIÓN DE TRADES */}
                {activeTab === 'trades' && (
                    <div className="crm-panel-card">
                        <div className="crm-search-wrapper">
                            <Search size={18} color="#666" style={{ marginRight: '8px' }} />
                            <input type="text" placeholder="Filtrar por creador de la oferta..." value={tradeSearch} onChange={(e) => setTradeSearch(e.target.value)} className="crm-search-input" />
                        </div>

                        <div className="crm-trades-list">
                            {trades.length === 0 ? (
                                <p style={{ color: '#666', textAlign: 'center', padding: '20px', margin: 0 }}>No hay ofertas públicas de intercambio publicadas.</p>
                            ) : (
                                trades.map(t => (
                                    <div key={t.id} className="crm-trade-row">
                                        <div>
                                            <div className="crm-trade-info-header">
                                                <span className="crm-td-id" style={{ padding: 0 }}>Ref: {t.id.substring(0, 8)}...</span>
                                                <span style={{ color: '#45a29e', fontSize: '13px', fontWeight: 600 }}>@{t.owner_name}</span>
                                                <span style={{
                                                    fontSize: '11px', padding: '2px 6px', borderRadius: '4px',
                                                    backgroundColor: t.status === 'open' ? 'rgba(0, 255, 136, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                                                    color: t.status === 'open' ? '#00ff88' : '#666'
                                                }}>{t.status.toUpperCase()}</span>
                                            </div>
                                            <p className="crm-trade-text">
                                                <strong style={{ color: '#45a29e' }}>ID Carta Ofertada:</strong> {t.offering_card_id || 'Ninguna'}
                                                <strong style={{ color: '#ffb03a', marginLeft: '16px' }}>Busca:</strong> {t.looking_for_text || 'Cualquier oferta'}
                                            </p>
                                        </div>
                                        <button onClick={() => handleDeleteTrade(t.id)} className="crm-btn-delete-trade">
                                            🗑️ BORRAR OFERTA
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="crm-pagination">
                            <button disabled={tradePage === 1} onClick={() => setTradePage(tradePage - 1)} className="crm-page-btn"><ChevronLeft size={16} /></button>
                            <span className="crm-page-indicator">Página {tradePage} de {totalTradePages}</span>
                            <button disabled={tradePage === totalTradePages} onClick={() => setTradePage(tradePage + 1)} className="crm-page-btn"><ChevronRight size={16} /></button>
                        </div>
                    </div>
                )}

                {/* PESTAÑA 4: LOGS DE AUDITORÍA */}
                {activeTab === 'logs' && (
                    <div className="crm-panel-card">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '420px', overflowY: 'auto' }}>
                            {logs && logs.length > 0 ? (
                                logs.map((l: any) => (
                                    <div key={l.id} style={{
                                        backgroundColor: '#0b0c10', padding: '12px 16px', borderRadius: '6px',
                                        borderLeft: `4px solid ${l.action_type === 'BAN' || l.action_type === 'PANIC_ON' ? '#ff4a4a' : '#45a29e'}`,
                                        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                                    }}>
                                        <div>
                                            <div style={{ display: 'flex', gap: '8px', fontSize: '12px', alignItems: 'center' }}>
                                                <span style={{ color: '#ffb03a', fontWeight: 'bold' }}>@{l.admin_username}</span>
                                                <span style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: '1px 4px', borderRadius: '3px', fontSize: '10px' }}>{l.action_type}</span>
                                            </div>
                                            <p style={{ margin: '4px 0 0 0', color: '#ccc', fontSize: '13px' }}>{l.details}</p>
                                        </div>
                                        <div style={{ color: '#444', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                            <Calendar size={12} />{new Date(l.created_at).toLocaleTimeString()}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p style={{ color: '#555', textAlign: 'center', padding: '20px' }}>No constan auditorías registradas en este nodo.</p>
                            )}
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}