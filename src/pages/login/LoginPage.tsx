import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { supabase } from '../../lib/supabaseClient';
import LoginHTML from './LoginHTML';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const from = location.state?.from?.pathname || "/";

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    loading || setLoading(true); // Evita doble click molesto
    setError(null);

    if (password.length < 6) {
      setError("LA CONTRASEÑA DEBE TENER AL MENOS 6 CARACTERES.");
      setLoading(false);
      return;
    }

    try {
      if (isRegister) {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { username: email.split('@')[0] } }
        });
        if (signUpError) throw signUpError;
        if (data.user) {
          alert("¡ENTRENADOR REGISTRADO! BIENVENIDO AL CLUB.");
          navigate(from, { replace: true });
        }
      } else {
        // 1. Intentar el login tradicional
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password
        });
        if (signInError) throw signInError;

        if (data.user) {
          // 2. 🛡️ ¡EL CANDADO DE CONTROL DE BANEOS!
          // Consultamos directamente su perfil en la tabla para ver su estado real
          const { data: profile, error: profileError } = await supabase
            .from('profiles')
            .select('state')
            .eq('id', data.user.id)
            .single();

          if (profileError) throw profileError;

          // 3. Si el usuario está baneado, lo rebotamos de inmediato
          if (profile?.state === 'banned') {
            await supabase.auth.signOut(); // Borramos el token JWT recién guardado
            setError("ACCESO DENEGADO: ESTA CUENTA SE ENCUENTRA SUSPENDIDA.");
            setLoading(false);
            return; // Detenemos el flujo aquí para que NO navegue
          }

          // 4. Si está activo, le abrimos la puerta
          navigate(from, { replace: true });
        }
      }
    } catch (err: any) {
      const msg = err.message.toLowerCase();
      if (msg.includes("rate limit")) setError("DEMASIADOS INTENTOS.");
      else if (msg.includes("already registered")) setError("ESTE EMAIL YA TIENE UNA CUENTA.");
      else if (msg.includes("invalid login")) setError("EMAIL O PASSWORD INCORRECTOS.");
      else if (msg.includes("confirmation")) setError("DEBES CONFIRMAR TU EMAIL.");
      else setError(err.message.toUpperCase());
    } finally {
      setLoading(false);
    }
  };

  return (
    <LoginHTML
      loading={loading}
      isRegister={isRegister}
      email={email}
      password={password}
      error={error}
      setEmail={setEmail}
      setPassword={setPassword}
      setIsRegister={setIsRegister}
      handleAuth={handleAuth}
      navigate={navigate}
    />
  );
}