
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import InteractiveFAQ from './components/InteractiveFAQ';
import { SlideId } from './types';

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState<SlideId>('intro');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const slides: { id: SlideId; label: string }[] = [
    { id: 'intro', label: 'Inicio' },
    { id: 'overview', label: 'Gestión' },
    { id: 'interactive-faq', label: 'Preguntas' },
    { id: 'thanks', label: 'Gracias' },
  ];

  const nextSlide = () => {
    const idx = slides.findIndex(s => s.id === currentSlide);
    if (idx < slides.length - 1) setCurrentSlide(slides[idx + 1].id);
  };

  const prevSlide = () => {
    const idx = slides.findIndex(s => s.id === currentSlide);
    if (idx > 0) setCurrentSlide(slides[idx - 1].id);
  };

  const renderSlide = () => {
    switch (currentSlide) {
      case 'intro':
        return (
          <Layout isGradient title="Modulo Administración del Personal">
            <div className="flex flex-col items-center justify-center h-full text-center space-y-8 mt-12">
              <div className="relative">
                <div className="w-48 h-48 md:w-64 md:h-64 border-4 border-white/30 rounded-full flex items-center justify-center animate-pulse">
                   <span className="text-8xl">🚀</span>
                </div>
              </div>
              <button 
                onClick={nextSlide}
                className="bg-white text-fyo-purple px-10 py-4 rounded-full font-bold text-xl hover:bg-gray-100 transition-all shadow-2xl hover:scale-105 active:scale-95 pointer-events-auto"
              >
                Comenzar Entrenamiento
              </button>
            </div>
          </Layout>
        );

      case 'overview':
        return (
          <Layout title="Administración de Personal" subtitle="Pilares del Módulo">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mt-8">
              <div className="space-y-6">
                <p className="text-lg text-gray-600 leading-relaxed">
                  Como líder fyo, eres el primer punto de contacto para tu equipo en temas administrativos críticos.
                </p>
                <ul className="space-y-4">
                  {[
                    { icon: '📅', title: 'Gestión de Licencias', desc: 'Carga, visualización, aprobaciones y excepciones.' },
                    { icon: '💰', title: 'Sueldos y Adelantos', desc: 'Acreditación de salario, anticipos y préstamos.' },
                    { icon: '🏥', title: 'Gestión de Prepaga', desc: 'Consultas y coberturas para el equipo.' },
                    { icon: '🌿', title: 'Política de Flexibilidad', desc: 'Día fyo/Amauta y equilibrio vida-trabajo.' },
                    { icon: '🚪', title: 'Egresos y Pasantías', desc: 'Renuncias, desvinculaciones y efectivizaciones.' },
                  ].map((item, i) => (
                    <li key={i} className="flex gap-4 p-4 rounded-2xl bg-white shadow-sm border border-gray-100 hover:shadow-md transition-all group">
                      <span className="text-3xl group-hover:scale-110 transition-transform">{item.icon}</span>
                      <div>
                        <h4 className="font-bold text-fyo-purple">{item.title}</h4>
                        <p className="text-sm text-gray-500">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="hidden md:flex justify-center">
                 {/* Symbolic icon container with text removed */}
                 <div className="relative w-full max-w-md aspect-square rounded-full bg-fyo-purple/5 flex items-center justify-center border-4 border-dashed border-fyo-purple/20">
                    <div className="absolute inset-0 flex items-center justify-center animate-spin-slow opacity-20">
                       <div className="w-full h-1 bg-gradient-to-r from-transparent via-fyo-purple to-transparent"></div>
                    </div>
                    <div className="relative z-10 text-center">
                       <div className="text-9xl transform hover:scale-110 transition-transform cursor-default">🌱</div>
                    </div>
                    {/* Floating icons for learning */}
                    <div className="absolute top-10 right-10 text-4xl animate-bounce" style={{ animationDelay: '0.2s' }}>📚</div>
                    <div className="absolute bottom-10 left-10 text-4xl animate-bounce" style={{ animationDelay: '0.5s' }}>🎓</div>
                    <div className="absolute top-20 left-4 text-4xl animate-pulse">💡</div>
                 </div>
              </div>
            </div>
          </Layout>
        );

      case 'interactive-faq':
        return (
          <Layout title="Centro de Dudas Interactivo" subtitle="Preguntas Frecuentes">
            <div className="mt-8 pb-20">
              <InteractiveFAQ />
            </div>
          </Layout>
        );

      case 'thanks':
        return (
          <Layout isGradient title="¡Gracias por tu compromiso!" subtitle="Fin del Módulo">
             <div className="flex flex-col items-center justify-center h-full text-center space-y-12 py-20">
                <div className="relative">
                   <div className="w-32 h-32 md:w-48 md:h-48 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md animate-pulse">
                      <span className="text-6xl md:text-8xl">✨</span>
                   </div>
                </div>
                <div className="space-y-4">
                  <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter">GRACIAS</h2>
                  <p className="text-xl md:text-2xl font-light opacity-80 max-w-lg mx-auto">
                    Recuerda que tu rol como líder es fundamental para el éxito de nuestra cultura.
                  </p>
                </div>
                <div className="flex gap-4">
                   <button 
                    onClick={() => setCurrentSlide('intro')}
                    className="bg-white/20 hover:bg-white/30 text-white border border-white px-8 py-3 rounded-full font-bold transition-all pointer-events-auto"
                   >
                     Reiniciar Módulo
                   </button>
                   <a 
                    href="mailto:talentos@fyo.com"
                    className="bg-white text-fyo-pink px-8 py-3 rounded-full font-bold shadow-xl hover:scale-105 transition-all pointer-events-auto"
                   >
                     Contactar a Talentos
                   </a>
                </div>
             </div>
          </Layout>
        );

      default:
        return null;
    }
  };

  return (
    <div className="relative selection:bg-fyo-pink selection:text-white">
      {/* Navigation Controls */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm p-3' : 'p-6'}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className={`font-black text-xl md:text-2xl ${currentSlide === 'intro' || currentSlide === 'thanks' ? 'text-white' : 'text-fyo-purple'}`}>
              Guía de Talentos <span className="font-thin">para Nuevos Líderes</span>
            </span>
          </div>
          <div className="hidden lg:flex gap-1">
            {slides.map(s => (
              <button
                key={s.id}
                onClick={() => setCurrentSlide(s.id)}
                className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${
                  currentSlide === s.id 
                  ? (currentSlide === 'intro' || currentSlide === 'thanks' ? 'bg-white text-fyo-purple' : 'bg-fyo-purple text-white')
                  : (currentSlide === 'intro' || currentSlide === 'thanks' ? 'text-white/50 hover:text-white' : 'text-gray-400 hover:text-fyo-purple')
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <div className="min-h-screen">
        {renderSlide()}
      </div>

      {/* Persistent Call-to-Action / Navigation */}
      <div className="fixed bottom-8 left-0 right-0 z-50 pointer-events-none px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center pointer-events-auto">
          <button 
            onClick={prevSlide}
            disabled={currentSlide === 'intro'}
            className={`p-4 rounded-full shadow-2xl transition-all border ${
              currentSlide === 'intro' || currentSlide === 'thanks'
              ? 'bg-white/20 border-white/30 text-white disabled:opacity-0 pointer-events-auto'
              : 'bg-white border-gray-100 text-fyo-purple disabled:opacity-0 hover:bg-gray-50 pointer-events-auto'
            }`}
          >
            ←
          </button>
          
          <div className="bg-white/90 backdrop-blur shadow-2xl rounded-full px-6 py-2 border border-gray-100 hidden sm:flex items-center gap-4">
             <div className="flex gap-1">
                {slides.map(s => (
                  <div key={s.id} className={`w-2 h-2 rounded-full transition-all ${currentSlide === s.id ? 'bg-fyo-pink w-6' : 'bg-gray-200'}`} />
                ))}
             </div>
             <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
               Página {slides.findIndex(s => s.id === currentSlide) + 1} de {slides.length}
             </span>
          </div>

          <button 
            onClick={nextSlide}
            disabled={currentSlide === 'thanks'}
            className={`p-4 rounded-full shadow-2xl transition-all border ${
              currentSlide === 'intro' || currentSlide === 'thanks'
              ? 'bg-white border-white text-fyo-pink disabled:opacity-0 hover:scale-110 pointer-events-auto'
              : 'bg-fyo-pink border-fyo-pink text-white disabled:opacity-0 hover:bg-fyo-pink/90 hover:scale-110 pointer-events-auto'
            }`}
          >
            {currentSlide === 'intro' ? 'Iniciar →' : 'Siguiente →'}
          </button>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-fadeIn { animation: fadeIn 0.6s ease-out forwards; }
        .animate-slideDown { animation: slideDown 0.3s ease-out forwards; }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
      `}</style>
    </div>
  );
};

export default App;
