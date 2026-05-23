import { useEffect, useState, useRef } from 'react';
import { User, LogOut, RefreshCw, Home, Layers, ArrowLeftRight, Search, ShieldAlert } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { supabase } from '../../lib/supabaseClient';
import './navbar.css';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const stopSyncRef = useRef(false);

  // 🛡️ CONTROL DE ROLES SEGURO
  const isAdmin = profile?.role === 'admin';
  const isModerator = profile?.role === 'moderator' || profile?.role === 'admin';

  // FUNCIÓN PARA OBTENER LOS TRADES ACTIVOS DEL REPOSITORIO GLOBAL
  const fetchDashboardMetrics = async () => {
    try {
      // Mantenemos la consulta por si necesitas la lógica, pero eliminamos el guardado en el estado inexistente
      await supabase
        .from('trades')
        .select('status')
        .or('status.eq.open,status.eq.pending');
    } catch (err) {
      console.error("Error al recuperar métricas rápidas del navbar:", err);
    }
  };

  useEffect(() => {
    const getProfile = async (userId: string) => {
      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();
      setProfile(data);
    };

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) getProfile(session.user.id);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        getProfile(session.user.id);
      } else {
        setProfile(null);
      }
    });

    const handleScroll = () => {
      const nav = document.querySelector(".navbar");
      if (window.scrollY > 50) nav?.classList.add("scrolled");
      else nav?.classList.remove("scrolled");
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      subscription.unsubscribe();
    };
  }, []);

  // ESCUCHA REALTIME DE EVENTOS
  useEffect(() => {
    if (isModerator) {
      fetchDashboardMetrics();

      const tradesChannel = supabase
        .channel('global-navbar-trades')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'trades' }, () => {
          fetchDashboardMetrics();
        })
        .subscribe();

      return () => {
        supabase.removeChannel(tradesChannel);
      };
    }
  }, [isModerator]);

  const syncDatabase = async () => {
    if (!isAdmin || isSyncing) return;

    const { data: cardsToUpdate, error: fetchError } = await supabase
      .from('cards_library')
      .select('id, name')
      .gte('id', 'B1a-062')
      .or('description.is.null,effect.is.null')
      .order('id', { ascending: true });

    if (fetchError || !cardsToUpdate || cardsToUpdate.length === 0) {
      alert("No hay cartas pendientes de actualización técnica desde B1a-062.");
      return;
    }

    if (!window.confirm(`Se actualizarán ${cardsToUpdate.length} cartas (Primera: ${cardsToUpdate[0].id}). ¿Comenzar?`)) return;

    setIsSyncing(true);
    stopSyncRef.current = false;
    let updatedCount = 0;

    for (const card of cardsToUpdate) {
      if (stopSyncRef.current) break;
      try {
        const parts = card.id.split('-');
        const localId = parts.pop();
        const setPrefix = parts.join('-');
        const apiUrl = `https://api.tcgdex.net/v2/en/sets/${setPrefix}/${localId}`;

        const response = await fetch(apiUrl);
        if (response.ok) {
          const data = await response.json();
          const isPokemon = data.category === "Pokemon";
          const updateData: any = { illustrator: data.illustrator, rarity: data.rarity };

          if (isPokemon) {
            updateData.hp = data.hp;
            updateData.type = data.types ? data.types[0] : null;
            updateData.stage = data.stage;
            updateData.suffix = data.suffix;
            updateData.attacks = data.attacks || [];
            updateData.abilities = data.abilities || [];
            updateData.weaknesses = data.weaknesses || [];
            updateData.retreat = data.retreat;
            updateData.description = data.description || "Sin descripción";
            updateData.effect = null;
          } else {
            updateData.effect = data.effect || "Efecto no disponible";
            updateData.hp = null;
            updateData.type = null;
            updateData.stage = null;
            updateData.suffix = null;
            updateData.attacks = [];
            updateData.abilities = [];
            updateData.description = null;
            updateData.weaknesses = [];
            updateData.retreat = null;
          }

          const { error: updateError } = await supabase.from('cards_library').update(updateData).eq('id', card.id);
          if (!updateError) updatedCount++;
        }
      } catch (err) {
        console.error(`Error en ${card.id}:`, err);
      }
      await new Promise(r => setTimeout(r, 450));
    }
    setIsSyncing(false);
    alert(`Sincronización finalizada. ${updatedCount} cartas actualizadas.`);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">

        {/* GRUPO IZQUIERDO */}
        <div className="nav-left-group">
          <button className="ps-btn logo-btn" onClick={() => navigate('/')}>
            <img src="/public-images/ui/IconPage.png" alt="Logo" />
          </button>

          <ul className="nav-links">
            <li>
              <Link to="/" className={`ps-btn roomtab button ${location.pathname === '/' ? 'cur' : ''}`}>
                <Home size={14} className="nav-icon" />
                <span>home</span>
              </Link>
            </li>
            <li>
              <Link to="/deck-builder" className={`ps-btn roomtab button ${location.pathname === '/deck-builder' ? 'cur' : ''}`}>
                <Layers size={14} className="nav-icon" />
                <span>deckbuilder</span>
              </Link>
            </li>
            <li>
              <Link to="/trade" className={`ps-btn roomtab button ${location.pathname === '/trade' ? 'cur' : ''}`}>
                <ArrowLeftRight size={14} className="nav-icon" />
                <span>trade</span>
              </Link>
            </li>
            <li>
              <Link to="/index" className={`ps-btn roomtab button ${location.pathname === '/index' ? 'cur' : ''}`}>
                <Search size={14} className="nav-icon" />
                <span>index</span>
              </Link>
            </li>

            {/* 🛡️ ENLACE ADMIN CRM SIN DISTINTIVOS */}
            {isModerator && (
              <li>
                <Link
                  to="/admin"
                  className={`ps-btn roomtab button ${location.pathname.startsWith('/admin') ? 'cur' : ''}`}
                  style={{
                    color: '#ff4a4a',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <ShieldAlert size={14} className="nav-icon" />
                  <span>admin crm</span>
                </Link>
              </li>
            )}
          </ul>
        </div>

        {/* GRUPO DERECHO */}
        <div className="nav-right-group">
          <ul className="nav-links-right">
            {isAdmin && (
              <li>
                <button
                  className={`ps-btn sync-dev-btn ${isSyncing ? 'spinning' : ''}`}
                  onClick={syncDatabase}
                  disabled={isSyncing}
                >
                  <RefreshCw size={14} className="nav-icon" />
                  <span>sync</span>
                </button>
              </li>
            )}

            {user ? (
              <>
                <li>
                  <div className="ps-btn user-profile-nav" onClick={() => navigate('/profile')}>
                    <img
                      src={profile?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}`}
                      alt="Avatar"
                      className="nav-avatar"
                    />
                    <span className="nav-username">
                      {(profile?.username || 'trainer').toLowerCase()}
                    </span>
                  </div>
                </li>
                <li>
                  <button onClick={handleLogout} className="ps-btn logout-btn">
                    <LogOut size={14} className="nav-icon" />
                    <span>logout</span>
                  </button>
                </li>
              </>
            ) : (
              <li>
                <button onClick={() => navigate('/login')} className="ps-btn login-btn">
                  <User size={14} className="nav-icon" />
                  <span>login</span>
                </button>
              </li>
            )}
          </ul>
        </div>

      </div>
    </nav>
  );
}