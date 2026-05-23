import { ChevronLeft, ChevronRight, X, Palette, Monitor, BookOpen } from 'lucide-react';
import Navbar from '../../components/common/navbar.tsx';

interface HomeHTMLProps {
  slides: any[];
  currentSlide: number;
  selectedCard: { src: string; alt: string } | null;
  nextSlide: () => void;
  prevSlide: () => void;
  goToSlide: (index: number) => void;
  handleCardClick: (src: string, alt: string) => void;
  closeCardModal: () => void;
}

export default function HomeHTML({
  slides,
  currentSlide,
  selectedCard,
  nextSlide,
  prevSlide,
  goToSlide,
  handleCardClick,
  closeCardModal
}: HomeHTMLProps) {
  return (
    <div className="antialiased font-space">
      <Navbar />

      {/* Hero Slider Section */}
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
                        <div className="bubble-black-small">
                          <div className="skew-text"><p>{slide.date.split(' al ')[0]}</p></div>
                        </div>
                        {slide.date.includes(' al ') && (
                          <div className="bubble-black-small alt">
                            <div className="skew-text"><p>al {slide.date.split(' al ')[1]}</p></div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                <div className="visuals-container">
                  <div className="cards-stack">
                    {slide.featuredCard.map((card: string, cIdx: number) => (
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

      {/* Expertise Section */}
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

      {/* Footer */}
      <footer className="footer-retro">
        <div className="footer-content">
          <div className="flex flex-col items-start">
            <img src="public-images/IconPage.png" alt="Footer Logo" style={{ width: '140px', height: '140px' }} className="mb-6 brightness-0 invert object-contain" />
            <p className="text-xl max-w-md font-medium leading-tight">Estudio creativo enfocado en visuales de alto contraste y estética retro-futurista.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 AYELET STUDIO</span>
          <span>VALENCIA, ES</span>
        </div>
      </footer>

      {/* Zoom Modal */}
      {selectedCard && (
        <div className="card-zoom-overlay" onClick={closeCardModal}>
          <button className="card-zoom-close" onClick={closeCardModal}><X size={32} /></button>
          <img src={selectedCard.src} alt={selectedCard.alt} className="card-zoom-image" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
}