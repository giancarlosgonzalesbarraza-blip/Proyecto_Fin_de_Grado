/* routes_shield.tsx */
import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';

export default function ProtectedRoute() {
    const [loading, setLoading] = useState(true);
    const [hasAccess, setHasAccess] = useState(false);

    useEffect(() => {
        const checkRole = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session?.user) {
                setHasAccess(false);
                setLoading(false);
                return;
            }

            const { data } = await supabase
                .from('profiles')
                .select('role')
                .eq('id', session.user.id)
                .single();

            // Permitimos la entrada solo a administradores o moderadores
            if (data?.role === 'admin' || data?.role === 'moderator') {
                setHasAccess(true);
            } else {
                setHasAccess(false);
            }
            setLoading(false);
        };

        checkRole();
    }, []);

    if (loading) return <div style={{ color: 'white', padding: '20px' }}>Verificando credenciales del sistema...</div>;

    // Si tiene el rol correcto renderiza la página interna, si no, lo expulsa al Home
    return hasAccess ? <Outlet /> : <Navigate to="/" replace />;
}