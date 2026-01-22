
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  isGradient?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, title, subtitle, isGradient = false }) => {
  return (
    <div className={`min-h-screen flex flex-col transition-all duration-500 ${isGradient ? 'bg-fyo-gradient text-white' : 'bg-gray-50 text-gray-900'}`}>
      <header className="p-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl ${isGradient ? 'bg-white text-fyo-purple' : 'bg-fyo-purple text-white'}`}>
            f
          </div>
          <span className={`font-bold text-xl ${isGradient ? 'text-white' : 'text-fyo-purple'}`}>fyo</span>
        </div>
        {/* Right side header text removed as requested */}
      </header>

      <main className="flex-1 flex flex-col p-8 md:p-16 max-w-7xl mx-auto w-full">
        {(title || subtitle) && (
          <div className="mb-12">
            {subtitle && <p className={`text-sm font-bold uppercase tracking-wider mb-2 ${isGradient ? 'text-white/80' : 'text-fyo-pink'}`}>{subtitle}</p>}
            {title && <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">{title}</h1>}
          </div>
        )}
        <div className="flex-1">
          {children}
        </div>
      </main>
      
      <footer className="p-6 text-center text-xs opacity-50 uppercase tracking-tighter">
        Administración de Personal y Gestión del Talento
      </footer>
    </div>
  );
};

export default Layout;
