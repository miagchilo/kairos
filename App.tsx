import React, { useEffect, useState } from 'react';
import { SignUpFlow } from './components/SignUpFlow';

const App: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate normalized position (-1 to 1) based on window center
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black overflow-hidden relative">
      
      {/* Parallax Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Top-left subtle glow - moves opposite to mouse for depth */}
        <div 
          className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] bg-gray-900/60 rounded-full blur-[120px] mix-blend-screen transition-transform duration-[1500ms] ease-out will-change-transform"
          style={{
            transform: `translate(${mousePos.x * -40}px, ${mousePos.y * -40}px)`
          }}
        />
        
        {/* Bottom-right subtle glow - moves with mouse but slower */}
        <div 
          className="absolute -bottom-[20%] -right-[10%] w-[60vw] h-[60vw] bg-gray-800/30 rounded-full blur-[150px] mix-blend-screen transition-transform duration-[1500ms] ease-out will-change-transform"
          style={{
            transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 20}px)`
          }}
        />
      </div>

      {/* Content Container - z-10 ensures it sits above the background */}
      <div className="relative z-10">
        {/* Minimal Header */}
        <nav className="fixed top-0 w-full p-6 flex justify-between items-center z-40 mix-blend-difference">
          <span className="font-bold text-xl tracking-tighter">KAIROS</span>
          <span className="text-[10px] font-bold border border-white/20 px-3 py-1 uppercase tracking-widest rounded-full">Member Access</span>
        </nav>

        {/* Main Content Area */}
        <main className="relative pt-32 pb-20 px-6 md:px-12 max-w-5xl mx-auto">
          <SignUpFlow />
        </main>

        {/* Footer */}
        <footer className="py-12 border-t border-gray-900 text-center">
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 text-[10px] uppercase tracking-widest text-gray-600 font-bold">
             <span>&copy; 2025 KAIROS</span>
             <a href="#" className="hover:text-white transition-colors">Instagram</a>
             <a href="#" className="hover:text-white transition-colors">Manifesto</a>
             <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;