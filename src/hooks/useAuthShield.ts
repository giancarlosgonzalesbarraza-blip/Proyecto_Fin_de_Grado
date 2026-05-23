// src/hooks/useAuthShield.ts
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';

export function useAuthShield() {
  const navigate = useNavigate();

  useEffect(() => {
    let realtimeChannel: any = null;

    const checkUserStatus = async () => {
      // 1. Obtener la sesión actual del navegador
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const myUserId = session.user.id;

      // 2. Consultar directamente su rol y estado en la tabla profiles
      const { data: profile } = await supabase
        .from('profiles')
        .select('role, state')
        .eq('id', myUserId)
        .single();

      // 3. Si está baneado, lo echamos de inmediato
      if (profile?.state === 'banned') {
        alert("Tu cuenta ha sido suspendida por la administración.");
        await supabase.auth.signOut();
        navigate('/login');
        return;
      }

      // 4. Verificación de Botón de Pánico Activo al cargar / reconectar
      const { data: config } = await supabase
        .from('app_settings')
        .select('maintenance_mode')
        .eq('id', 'system_config')
        .maybeSingle();

      if (config?.maintenance_mode && profile?.role !== 'admin') {
        alert("El servidor se encuentra temporalmente en mantenimiento de emergencia.");
        await supabase.auth.signOut();
        navigate('/login');
        return;
      }

      // -----------------------------------------------------------------
      // 🔥 ESCUCHA EN TIEMPO REAL: Reacción instantánea a eventos del servidor
      // -----------------------------------------------------------------
      if (!realtimeChannel) {
        realtimeChannel = supabase
          .channel(`global-security-shield-${myUserId}`)
          // Regla A: Escucha cambios en su propio perfil (Baneos o Degradaciones/Ascensos)
          .on(
            'postgres_changes',
            { event: 'UPDATE', schema: 'public', table: 'profiles', filter: `id=eq.${myUserId}` },
            async (payload) => {
              if (payload.new) {
                const nextState = payload.new.state;
                const nextRole = payload.new.role;

                // Si es baneado o si su rol cambia (forzamos re-logeo para recalcular permisos)
                if (nextState === 'banned') {
                  alert("Tu cuenta ha sido suspendida de forma inmediata.");
                  await supabase.auth.signOut();
                  navigate('/login');
                } else if (nextRole === 'user' && profile?.role !== 'user') {
                  // Detecta si ha dejado de ser Staff (degradado)
                  alert("Tus permisos de staff han sido revocados. Sesión cerrada.");
                  await supabase.auth.signOut();
                  navigate('/login');
                } else if (nextRole !== profile?.role) {
                  // Cualquier otro cambio estructural de rango (ej: Moderador -> Admin o viceversa)
                  alert("Tu rango en el sistema ha sido actualizado. Por seguridad, inicia sesión de nuevo.");
                  await supabase.auth.signOut();
                  navigate('/login');
                }
              }
            }
          )
          // Regla B: Escucha reactiva al interruptor del Botón de Pánico
          .on(
            'postgres_changes',
            { event: 'UPDATE', schema: 'public', table: 'app_settings', filter: 'id=eq.system_config' },
            async (payload) => {
              if (payload.new && payload.new.maintenance_mode === true) {
                // Consultamos el rol fresco para evitar desfases en el cliente
                const { data: freshProfile } = await supabase
                  .from('profiles')
                  .select('role')
                  .eq('id', myUserId)
                  .single();

                if (freshProfile && freshProfile.role !== 'admin') {
                  alert("Mantenimiento global activado por el administrador raíz. Conexión interrumpida.");
                  await supabase.auth.signOut();
                  navigate('/login');
                }
              }
            }
          )
          .subscribe();
      }
    };

    // Ejecutar la comprobación inicial
    checkUserStatus();

    // Escuchar si el token se refresca o inicia sesión otra cuenta
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
        checkUserStatus();
      }
    });

    return () => {
      subscription.unsubscribe();
      if (realtimeChannel) supabase.removeChannel(realtimeChannel);
    };
  }, [navigate]);
}