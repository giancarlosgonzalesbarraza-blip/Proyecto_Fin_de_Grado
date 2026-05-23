import { useEffect, useState } from 'react';
import HomeHTML from './HomeHTML';

// Definición de tipos para mayor claridad y seguridad
interface Slide {
  label: string;
  title: string;
  bubbleWidth: string;
  date?: string;
  volcarona: string;
  ribombee: string;
  featuredCard: string[];
  gradient: string;
}

interface SelectedCard {
  src: string;
  alt: string;
}

// Mover los datos fuera del componente evita que se redeclaren en cada render
const SLIDES: Slide[] = [
  {
    label: "Llega el nuevo set:",
    title: "Desfile de Ensueño",
    bubbleWidth: "500px",
    date: "Del 29 de enero de 2026 a las 01:00 UTC al 31 de febrero de 2026 a las 05:59 UTC",
    volcarona: "public-images/ui/volcarona.png",
    ribombee: "public-images/ui/ribombee.png",
    featuredCard: ["MegaMawileEx.png", "MegaGardevoirEx.png"],
    gradient: "radial-gradient(circle at 70% 50%, #900BBD 0%, #170557 100%)"
  },
  {
    label: "Evento Especial Limitado:",
    title: "Mega Latios ex llega al juego",
    bubbleWidth: "580px",
    date: "Del 11 de enero de 2026 a las 06:00 UTC al 21 de enero de 2026 a las 05:59 UTC",
    volcarona: "public-images/ui/volcarona.png",
    ribombee: "public-images/ui/ribombee.png",
    featuredCard: ["MegaLatiosex.png"],
    gradient: "radial-gradient(circle at 70% 50%, #00d2ff 0%, #001f3f 100%)"
  },
  {
    label: "Nuevas cartas inmersivas:",
    title: "Mega Gardevoir Ex y Meowth",
    bubbleWidth: "550px",
    volcarona: "public-images/ui/volcarona.png",
    ribombee: "public-images/ui/ribombee.png",
    featuredCard: ["MeowthI.png", "MegaGardevoirExInmersive.png"],
    gradient: "radial-gradient(23.62% 46.56% at 70.99% 53.44%, #46324D 29.81%, rgba(29, 28, 31, 0.5) 100%)"
  },
  {
    label: "Nuevas cartas corona:",
    title: "Meloetta y Poncho Protector",
    bubbleWidth: "550px",
    volcarona: "public-images/ui/volcarona.png",
    ribombee: "public-images/ui/ribombee.png",
    featuredCard: ["MeloettaCrown.png", "ProtectivePonchoCrown.png"],
    gradient: "radial-gradient(circle at 70% 50%, #FFD700 0%, #B87333 40%, #2B1B0E 100%)"
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedCard, setSelectedCard] = useState<SelectedCard | null>(null);

  useEffect(() => {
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
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(interval);
    };
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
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
    <div
      className="home-page-wrapper page-home"
      style={{
        ['--current-bg' as any]: SLIDES[currentSlide].gradient,
        minHeight: '100vh',
        width: '100%'
      }}
    >
      {/* --- LIMPIEZA DE FUERZA BRUTA: Eliminadas las reglas que encogían los botones activos --- */}
      <style>{`
        .navbar::after, 
        div.navbar::after,
        .home-page-wrapper .navbar::after {
          content: none !important;
          display: none !important;
          height: 0px !important;
          background: transparent !important;
          background-color: transparent !important;
          border: none !important;
          opacity: 0 !important;
          visibility: hidden !important;
        }
      `}</style>

      <HomeHTML
        slides={SLIDES}
        currentSlide={currentSlide}
        selectedCard={selectedCard}
        nextSlide={nextSlide}
        prevSlide={prevSlide}
        goToSlide={goToSlide}
        handleCardClick={handleCardClick}
        closeCardModal={closeCardModal}
      />
    </div>
  );
}