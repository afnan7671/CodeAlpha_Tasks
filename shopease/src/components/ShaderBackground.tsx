import React, { useEffect, useState } from 'react';

export const ShaderBackground: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate normal position between -0.5 and 0.5
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-[#0c0d14]">
      {/* Dynamic Ambient Blur Spheres */}
      <div 
        className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-br from-[#8b5cf6]/20 to-[#d0bcff]/5 blur-[120px] animate-pulse"
        style={{
          transform: `translate(${mousePos.x * 0.4}px, ${mousePos.y * 0.4}px)`,
          transition: 'transform 0.8s cubic-bezier(0.1, 0.8, 0.2, 1)',
        }}
      />
      <div 
        className="absolute top-[40%] right-[-5%] w-[45vw] h-[45vw] rounded-full bg-gradient-to-bl from-[#3c0091]/25 to-[#a078ff]/10 blur-[140px]"
        style={{
          transform: `translate(${mousePos.x * -0.3}px, ${mousePos.y * -0.3}px)`,
          transition: 'transform 1s cubic-bezier(0.1, 0.8, 0.2, 1)',
        }}
      />
      <div 
        className="absolute -bottom-[15%] left-[20%] w-[55vw] h-[55vw] rounded-full bg-gradient-to-tr from-[#1e1b4b]/45 to-[#ccbeff]/10 blur-[150px]"
        style={{
          transform: `translate(${mousePos.x * 0.2}px, ${mousePos.y * -0.2}px)`,
          transition: 'transform 1.2s cubic-bezier(0.1, 0.8, 0.2, 1)',
        }}
      />

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-80"
        style={{
          transform: `translate(${mousePos.x * 0.1}px, ${mousePos.y * 0.1}px)`,
          transition: 'transform 1.5s cubic-bezier(0.1, 0.8, 0.2, 1)',
        }}
      />

      {/* Subtle Noise Dust overlay */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none mix-blend-overlay bg-[url('https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1200&q=80')]" />
    </div>
  );
};
