import { useEffect, useState } from 'react';
import { ShoppingCart, Palette, Monitor, BookOpen, ChevronLeft, ChevronRight, X, ExternalLink, User, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient'; 
import '../styles/Home.css';

export default function Home() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedCard, setSelectedCard] = useState<{ src: string; alt: string; } | null>(null);
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);

  const slides = [
    {
      label: "Llega el nuevo set:",
      title: "Desfile de Ensueño",
      bubbleWidth: "500px", 
      date: "Del 29 de enero de 2026 a las 01:00 UTC al 31 de febrero de 2026 a las 05:59 UTC",
      volcarona: "public-images/volcarona.png",
      ribombee: "public-images/ribombee.png",
      featuredCard: ["MegaMawileEx.png", "MegaGardevoirEx.png"],
      gradient: "radial-gradient(circle at 70% 50%, #900BBD 0%, #170557 100%)"
    },
    {
      label: "Evento Especial Limitado:",
      title: "Mega Latios ex llega al juego",
      bubbleWidth: "580px",
      date: "Del 11 de enero de 2026 a las 06:00 UTC al 21 de enero de 2026 a las 05:59 UTC",
      volcarona: "public-images/volcarona.png",
      ribombee: "public-images/ribombee.png",
      featuredCard: ["MegaLatiosex.png"],
      gradient: "radial-gradient(circle at 70% 50%, #00d2ff 0%, #001f3f 100%)"
    },
    {
      label: "Nuevas cartas inmersivas:",
      title: "Mega Gardevoir Ex y Meowth",
      bubbleWidth: "550px",
      volcarona: "public-images/volcarona.png",
      ribombee: "public-images/ribombee.png",
      featuredCard: ["MeowthI.png" , "MegaGardevoirExInmersive.png"],
      gradient: "radial-gradient(23.62% 46.56% at 70.99% 53.44%, #46324D 29.81%, rgba(29, 28, 31, 0.5) 100%)"
    },
    {
      label: "Nuevas cartas corona:",
      title: "Meloetta y Poncho Protector",
      bubbleWidth: "550px",
      volcarona: "public-images/volcarona.png",
      ribombee: "public-images/ribombee.png",
      featuredCard: ["MeloettaCrown.png" , "ProtectivePonchoCrown.png"],
      gradient: "radial-gradient(circle at 70% 50%, #FFD700 0%, #B87333 40%, #2B1B0E 100%)"
    }
  ];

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

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("active");
      });
    }, { threshold: 0.1 });

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    window.addEventListener("scroll", handleScroll);

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(interval);
      subscription.unsubscribe();
    };
  }, [slides.length]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const goToSlide = (index: number) => setCurrentSlide(index);
  
  const handleCardClick = (src: string, alt: string) => {
    setSelectedCard({ src, alt });
    document.body.style.overflow = 'hidden';
  };

  const closeCardModal = () => {
    setSelectedCard(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="antialiased font-space">
      <nav className="navbar">
        <div className="nav-left-group">
          <div className="logo flex items-center justify-center">
            <img 
              src="/public-images/IconPage.png" 
              alt="Logo Icon" 
              style={{ width: '65px', height: '65px' }}
              className="object-contain transition-transform hover:scale-110 duration-300" 
            />
          </div>
          <ul className="nav-links">
            <li><Link to="/" className="active">HOME</Link></li>
            <li><a href="#deck-builder">DECK BUILDER</a></li>
            <li><Link to="/trade">TRADE</Link></li>
            <li><Link to="/index">INDEX</Link></li>
            <li><a href="#expertise">EXPERTISE</a></li>
          </ul>
        </div>

        <div className="nav-right-group">
          <a href="https://www.cardmarket.com" target="_blank" rel="noopener noreferrer" className="shop-btn">
            <ShoppingCart size={18} />
          </a>
          
          {user ? (
            <>
              <div className="user-profile-nav" onClick={() => navigate('/profile')}>
                <img 
                  src={profile?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}`} 
                  alt="Avatar" 
                  className="nav-avatar" 
                />
                <span className="nav-username">{profile?.username || 'Trainer'}</span>
              </div>
              <button onClick={handleLogout} className="logout-btn" title="Log Out">
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <button onClick={() => navigate('/login')} className="login-btn flex items-center gap-2">
              <User size={18} />
              LOGIN
            </button>
          )}
        </div>
      </nav>

      <section id="home" className="home-slider-container">
        <div className="home-slider-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
          {slides.map((slide, idx) => (
            <div key={idx} className="home-slider-slide" style={{ background: slide.gradient }}>
              <div className="new-home-content">
                <div className="dialogue-container">
                  <img src={slide.volcarona} className="poke-pixel volcarona" alt="volcarona" />
                  <div className="bubble-title-group">
                    <div className="bubble-black-title"><span className="skew-text">Today's news</span></div>
                  </div>
                  <div className="main-info-group">
                    <div className="bubble-white-large" style={{ width: slide.bubbleWidth || 'auto', minWidth: 'fit-content' }}>
                      <div className="skew-text">
                        <p className="event-label">{slide.label}</p>
                        <h2 className="event-title">{slide.title}</h2>
                      </div>
                      <img src={slide.ribombee} className="poke-pixel ribombee" alt="ribombee" />
                    </div>
                    {slide.date && (
                      <div className="flex flex-wrap">
                        <div className="bubble-black-small"><div className="skew-text"><p>{slide.date.split(' al ')[0]}</p></div></div>
                        {slide.date.includes(' al ') && (
                          <div className="bubble-black-small alt"><div className="skew-text"><p>al {slide.date.split(' al ')[1]}</p></div></div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                <div className="visuals-container">
                  <div className="cards-stack">
                    {slide.featuredCard.map((card, cIdx) => (
                      <img 
                        key={cIdx} 
                        src={`public-images/cards/${card}`} 
                        className={`home-featured-card card-pos-${cIdx}`} 
                        alt="Pokemon Card" 
                        onClick={() => handleCardClick(`public-images/cards/${card}`, "Featured")} 
                      />
                    ))}
                  </div>
                  <button className="btn-mas-informacion">MAS INFORMACION</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button onClick={prevSlide} className="slider-btn prev"><ChevronLeft size={28} /></button>
        <button onClick={nextSlide} className="slider-btn next"><ChevronRight size={28} /></button>
        <div className="slider-dots">
          {slides.map((_, index) => (
            <button key={index} onClick={() => goToSlide(index)} className={`slider-dot ${index === currentSlide ? 'active' : ''}`} />
          ))}
        </div>
      </section>

      <section id="expertise" className="section bg-[#fff5f0]">
        <div className="expertise-header reveal text-center mb-16">
          <h2 className="inline-block bg-[#ffeb3b] text-black border-4 border-black px-8 py-4 text-4xl font-black shadow-[8px_8px_0_#000] skew-x-[-2deg]">MY EXPERTISE</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full max-w-7xl mx-auto px-6">
          <div className="image-card p-10 flex flex-col items-center text-center reveal bg-white">
            <div className="mb-6 p-4 bg-blue-600 text-white border-4 border-black shadow-[4px_4px_0_#000] scale-125"><Palette /></div>
            <h3 className="text-2xl font-black mb-4">Branding</h3>
            <p className="font-medium text-gray-700">Identidades visuales únicas con un golpe retro-moderno.</p>
          </div>
          <div className="image-card p-10 flex flex-col items-center text-center reveal bg-white">
            <div className="mb-6 p-4 bg-yellow-400 text-black border-4 border-black shadow-[4px_4px_0_#000] scale-125"><Monitor /></div>
            <h3 className="text-2xl font-black mb-4">UI/UX Design</h3>
            <p className="font-medium text-gray-700">Experiencias digitales que son funcionales y estéticas.</p>
          </div>
          <div className="image-card p-10 flex flex-col items-center text-center reveal bg-white">
            <div className="mb-6 p-4 bg-fuchsia-500 text-white border-4 border-black shadow-[4px_4px_0_#000] scale-125"><BookOpen /></div>
            <h3 className="text-2xl font-black mb-4">Editorial</h3>
            <p className="font-medium text-gray-700">Diseño de maquetación para medios que demandan atención.</p>
          </div>
        </div>
      </section>

      <section id="gallery" className="section bg-[#4b22ff] text-white">
        <div className="expertise-header reveal text-center mb-16">
          <h2 className="inline-block bg-white text-black border-4 border-black px-8 py-4 text-4xl font-black shadow-[8px_8px_0_#000]">LATEST WORK</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl mx-auto px-6">
          {[1, 2, 3].map((item) => (
            <div key={item} className="reveal group relative overflow-hidden border-4 border-black bg-white shadow-[10px_10px_0_#000] aspect-[4/3] cursor-pointer">
              <div className="absolute inset-0 bg-gray-200 flex items-center justify-center text-black font-black opacity-10">PROJECT_{item}</div>
              <div className="absolute inset-0 bg-[#ffeb3b] translate-y-full group-hover:translate-y-0 transition-transform duration-300 p-8 flex flex-col justify-between">
                <div>
                  <h4 className="text-black text-2xl font-black uppercase mb-2">Proyecto Destacado</h4>
                  <p className="text-black font-medium">Diseño de interfaz y experiencia de usuario para plataforma gaming.</p>
                </div>
                <button className="flex items-center gap-2 text-black font-black underline uppercase tracking-tighter">Ver proyecto <ExternalLink size={18} /></button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer-retro">
        <div className="footer-content">
          <div className="flex flex-col items-start">
            <img src="/public-images/IconMagePage.png" alt="Footer Logo" style={{ width: '140px', height: '140px' }} className="mb-6 brightness-0 invert object-contain" />
            <p className="text-xl max-w-md font-medium leading-tight">Estudio creativo enfocado en visuales de alto contraste y estética retro-futurista.</p>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-yellow-400 font-black text-2xl uppercase underline italic">Sitemap</h3>
            <Link to="/" className="hover:text-fuchsia-400 transition-colors">Home</Link>
            <a href="#expertise" className="hover:text-fuchsia-400 transition-colors">Expertise</a>
            <a href="#gallery" className="hover:text-fuchsia-400 transition-colors">Work</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 AYELET STUDIO</span>
          <span>VALENCIA, ES</span>
        </div>
      </footer>

      {selectedCard && (
        <div className="card-zoom-overlay" onClick={closeCardModal}>
          <button className="card-zoom-close" onClick={closeCardModal}><X size={32} /></button>
          <img src={selectedCard.src} alt={selectedCard.alt} className="card-zoom-image" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
}