import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabaseClient';
import AdminDashboardHTML from './dashboard_html';

interface Profile {
    id: string;
    username: string;
    role: string;
    state: string;
    updated_at: string;
}

interface Trade {
    id: string;
    owner_name: string;
    offering_card_id: string | null;
    looking_for_text: string | null;
    status: string;
    created_at: string;
    owner_id: string | null;
    interested_id: string | null;
}

interface AdminLog {
    id: string;
    admin_id: string;
    admin_username: string;
    action_type: 'BAN' | 'UNBAN' | 'DELETE_TRADE' | 'ROLE_CHANGE' | 'PANIC_ON' | 'PANIC_OFF';
    target_id: string;
    details: string;
    created_at: string;
}

function useDebounce<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);
    useEffect(() => {
        const handler = setTimeout(() => setDebouncedValue(value), delay);
        return () => clearTimeout(handler);
    }, [value, delay]);
    return debouncedValue;
}

export default function AdminDashboard() {
    const navigate = useNavigate();
    const [currentAdmin, setCurrentAdmin] = useState<Profile | null>(null);
    const [activeTab, setActiveTab] = useState<'metrics' | 'users' | 'trades' | 'logs'>('metrics');
    const [metrics, setMetrics] = useState({ totalUsers: 0, activeTrades: 0, completedTrades: 0 });
    const [maintenanceMode, setMaintenanceMode] = useState(false);
    const [loading, setLoading] = useState(true);

    // Configuración de Perfiles (Usuarios)
    const [users, setUsers] = useState<Profile[]>([]);
    const [userSearch, setUserSearch] = useState('');
    const debouncedUserSearch = useDebounce(userSearch, 400);
    const [userPage, setUserPage] = useState(1);
    const [totalUserPages, setTotalUserPages] = useState(1);

    // Configuración de Trades
    const [trades, setTrades] = useState<Trade[]>([]);
    const [tradeSearch, setTradeSearch] = useState('');
    const debouncedTradeSearch = useDebounce(tradeSearch, 400);
    const [tradePage, setTradePage] = useState(1);
    const [totalTradePages, setTotalTradePages] = useState(1);

    // Historial Forense (Logs)
    const [logs, setLogs] = useState<AdminLog[]>([]);

    const ITEMS_PER_PAGE = 5;

    // 🛡️ 1. CONTROL DE ACCESO INTERNO
    useEffect(() => {
        async function checkAdminAuth() {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                navigate('/login');
                return;
            }

            const { data: profile, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single();

            if (error || !profile || profile.state === 'banned' || (profile.role !== 'admin' && profile.role !== 'moderator')) {
                await supabase.auth.signOut();
                navigate('/login');
                return;
            }
            setCurrentAdmin(profile);
        }
        checkAdminAuth();
    }, [navigate]);

    // 📝 2. CONECTORES PARA ESCRITURA INMUTABLE DE LOGS
    const insertLog = async (actionType: AdminLog['action_type'], targetId: string, details: string) => {
        try {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session?.user) return;

            const adminId = session.user.id;
            const adminUser = currentAdmin?.username || session.user.email || 'Admin Staff';

            const { error } = await supabase.from('admin_logs').insert({
                admin_id: adminId,
                admin_username: adminUser,
                action_type: actionType,
                target_id: String(targetId),
                details: details
            });

            if (error) console.error('Error insertando log:', error.message);
            if (activeTab === 'logs') fetchLogsData();
        } catch (err) {
            console.error('Error log exception:', err);
        }
    };

    const fetchMetrics = async () => {
        try {
            const { count: uCount } = await supabase.from('profiles').select('*', { count: 'exact', head: true });
            const { count: tActive } = await supabase.from('trades').select('*', { count: 'exact', head: true }).eq('status', 'open');
            const { count: tClosed } = await supabase.from('trades').select('*', { count: 'exact', head: true }).eq('status', 'completed');

            setMetrics({
                totalUsers: uCount || 0,
                activeTrades: tActive || 0,
                completedTrades: tClosed || 0
            });

            const { data: config } = await supabase
                .from('app_settings')
                .select('maintenance_mode')
                .eq('id', 'system_config')
                .maybeSingle();

            if (config) setMaintenanceMode(config.maintenance_mode);
        } catch (error) {
            console.error('Error fetching metrics:', error);
        }
    };

    useEffect(() => {
        setLoading(true);
        fetchMetrics().finally(() => setLoading(false));
    }, []);

    // Carga y Filtro de Usuarios
    useEffect(() => {
        if (activeTab !== 'users') return;

        async function fetchUsers() {
            setLoading(true);
            try {
                let countQuery = supabase.from('profiles').select('*', { count: 'exact', head: true });
                if (debouncedUserSearch) {
                    countQuery = countQuery.ilike('username', `%${debouncedUserSearch}%`);
                }
                const { count } = await countQuery;
                setTotalUserPages(Math.ceil((count || 0) / ITEMS_PER_PAGE) || 1);

                let dataQuery = supabase.from('profiles').select('*');
                if (debouncedUserSearch) {
                    dataQuery = dataQuery.ilike('username', `%${debouncedUserSearch}%`);
                }

                const from = (userPage - 1) * ITEMS_PER_PAGE;
                const to = from + ITEMS_PER_PAGE - 1;

                const { data, error } = await dataQuery
                    .order('role', { ascending: true })
                    .range(from, to);

                if (error) throw error;
                setUsers(data || []);
            } catch (error) {
                console.error('Error fetching users:', error);
            } finally {
                setLoading(false);
            }
        }
        fetchUsers();
    }, [activeTab, debouncedUserSearch, userPage]);

    useEffect(() => { setUserPage(1); }, [debouncedUserSearch]);

    const fetchTradesData = async () => {
        try {
            let countQuery = supabase.from('trades').select('*', { count: 'exact', head: true });
            if (debouncedTradeSearch) {
                countQuery = countQuery.ilike('owner_name', `%${debouncedTradeSearch}%`);
            }
            const { count } = await countQuery;
            setTotalTradePages(Math.ceil((count || 0) / ITEMS_PER_PAGE) || 1);

            let dataQuery = supabase.from('trades').select('id, owner_name, offering_card_id, looking_for_text, status, created_at, owner_id, interested_id');
            if (debouncedTradeSearch) {
                dataQuery = dataQuery.ilike('owner_name', `%${debouncedTradeSearch}%`);
            }

            const from = (tradePage - 1) * ITEMS_PER_PAGE;
            const to = from + ITEMS_PER_PAGE - 1;

            const { data, error } = await dataQuery
                .order('created_at', { ascending: false })
                .range(from, to);

            if (error) throw error;
            setTrades(data || []);
        } catch (error) {
            console.error('Error fetching trades:', error);
        }
    };

    useEffect(() => {
        if (activeTab !== 'trades') return;
        setLoading(true);
        fetchTradesData().finally(() => setLoading(false));
    }, [activeTab, debouncedTradeSearch, tradePage]);

    useEffect(() => { setTradePage(1); }, [debouncedTradeSearch]);

    const fetchLogsData = async () => {
        setLoading(true);
        const { data } = await supabase.from('admin_logs').select('*').order('created_at', { ascending: false }).limit(30);
        setLogs(data || []);
        setLoading(false);
    };

    useEffect(() => {
        if (activeTab !== 'logs') return;
        fetchLogsData();
    }, [activeTab]);

    // 🔥 3. ESCUCHA SINCRÓNICA REALTIME OPTIMIZADA
    useEffect(() => {
        if (!currentAdmin) return;

        const channel = supabase
            .channel('security-realtime-room')
            .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'profiles' }, async (payload) => {
                if (!payload.new) return;

                // Si el perfil cambiado es el del administrador actual que opera el panel
                if (payload.new.id === currentAdmin.id) {
                    const nextState = payload.new.state;
                    const nextRole = payload.new.role;

                    if (nextState === 'banned' || nextRole === 'user' || nextRole !== currentAdmin.role) {
                        await supabase.auth.signOut();
                        navigate('/login');
                        alert('Tus credenciales o tu rango del sistema han sido actualizados. Por seguridad debes volver a iniciar sesión.');
                        return;
                    }
                }

                // MUTACIÓN LOCAL LIMPIA: Evita re-consultar a la base de datos entera en bucle
                if (activeTab === 'users') {
                    setUsers(prev => prev.map(u => u.id === payload.new.id ? { ...u, ...payload.new } : u));
                }
            })
            .on('postgres_changes', { event: '*', schema: 'public', table: 'trades' }, () => {
                fetchMetrics();
                if (activeTab === 'trades') fetchTradesData();
            })
            .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'app_settings', filter: 'id=eq.system_config' }, async (payload) => {
                if (payload.new && typeof payload.new.maintenance_mode !== 'undefined') {
                    const liveMaint = payload.new.maintenance_mode;
                    setMaintenanceMode(liveMaint);

                    // Si se activa el pánico, expulsa a los moderadores. Solo preserva al admin raíz
                    if (liveMaint && currentAdmin.role !== 'admin') {
                        await supabase.auth.signOut();
                        navigate('/login');
                        alert('El sistema ha entrado en un estado de congelación de emergencia global.');
                    }
                }
            })
            .subscribe();

        return () => { supabase.removeChannel(channel); };
    }, [currentAdmin, activeTab, navigate]);


    const handleToggleBan = async (targetUser: Profile) => {
        if (targetUser.role === 'admin') {
            alert('Jerarquía denegada: No se puede restringir al Administrador raíz.');
            return;
        }
        if (currentAdmin?.role === 'moderator' && targetUser.role === 'moderator') {
            alert('Acción inválida: Un moderador no puede banear a otro miembro del Staff.');
            return;
        }

        const nextState = targetUser.state === 'banned' ? 'active' : 'banned';
        try {
            const { error } = await supabase.from('profiles').update({ state: nextState }).eq('id', targetUser.id);
            if (error) throw error;

            setUsers(prev => prev.map(u => u.id === targetUser.id ? { ...u, state: nextState } : u));
            await insertLog(nextState === 'banned' ? 'BAN' : 'UNBAN', targetUser.id, `Cambió el estado del entrenador @${targetUser.username} a [${nextState.toUpperCase()}].`);
        } catch (error) {
            alert('No se pudo modificar el acceso del entrenador.');
        }
    };

    const handleRoleChange = async (targetUser: Profile, newRole: 'user' | 'moderator') => {
        if (currentAdmin?.role !== 'admin') {
            alert('Permisos insuficientes para reasignar roles estructurales.');
            return;
        }
        try {
            const { error } = await supabase.from('profiles').update({ role: newRole }).eq('id', targetUser.id);
            if (error) throw error;

            setUsers(prev => prev.map(u => u.id === targetUser.id ? { ...u, role: newRole } : u));
            await insertLog('ROLE_CHANGE', targetUser.id, `Cambio de rango para @${targetUser.username} asignándole: [${newRole.toUpperCase()}].`);
        } catch (error) {
            alert('Error al alterar privilegios en el nodo cloud.');
        }
    };

    const handleDeleteTrade = async (tradeId: string) => {
        if (!confirm('¿Seguro que deseas eliminar permanentemente esta oferta del mercado público?')) return;
        try {
            const tradeACancelar = trades.find(t => t.id === tradeId);
            const ownerName = tradeACancelar ? tradeACancelar.owner_name : 'Desconocido';

            const { error } = await supabase.from('trades').delete().eq('id', tradeId);
            if (error) throw error;

            setTrades(prev => prev.filter(t => t.id !== tradeId));
            await insertLog('DELETE_TRADE', tradeId, `Eliminó de forma forzada la oferta de intercambio pública del entrenador @${ownerName}.`);
        } catch (error) {
            alert('No se pudo eliminar la oferta del servidor.');
        }
    };

    const handleTogglePanicButton = async () => {
        if (currentAdmin?.role !== 'admin') return;
        const nextMode = !maintenanceMode;
        if (!confirm(nextMode ? '¿⚠️ CONGELAR SERVIDORES? Provocará la desconexión inmediata de todos los moderadores y usuarios.' : '¿Restaurar el ecosistema de red?')) return;

        try {
            const { data, error } = await supabase
                .from('app_settings')
                .update({ maintenance_mode: nextMode })
                .eq('id', 'system_config')
                .select();

            if (error) throw error;

            if (data && data.length > 0) {
                setMaintenanceMode(data[0].maintenance_mode);
            }

            await insertLog(nextMode ? 'PANIC_ON' : 'PANIC_OFF', 'system_config', nextMode ? 'Bloqueo forzado masivo por brecha o mantenimiento.' : 'Mercado reabierto al público.');
        } catch (err) {
            console.error(err);
            alert('Error al conmutar el estado maestro.');
        }
    };

    return (
        <AdminDashboardHTML
            currentAdmin={currentAdmin}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            metrics={metrics}
            maintenanceMode={maintenanceMode}
            loading={loading}
            users={users}
            userSearch={userSearch}
            setUserSearch={setUserSearch}
            userPage={userPage}
            setUserPage={setUserPage}
            totalUserPages={totalUserPages}
            trades={trades}
            tradeSearch={tradeSearch}
            setTradeSearch={setTradeSearch}
            tradePage={tradePage}
            setTradePage={setTradePage}
            totalTradePages={totalTradePages}
            logs={logs}
            handleToggleBan={handleToggleBan}
            handleRoleChange={handleRoleChange}
            handleDeleteTrade={handleDeleteTrade}
            handleTogglePanicButton={handleTogglePanicButton}
        />
    );
}