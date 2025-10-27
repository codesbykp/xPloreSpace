'use client';

import { useEffect } from 'react';

export default function HomePage() {
  useEffect(() => {
    // Check if user is already logged in
    const storedUser = localStorage.getItem('xploreUser');
    if (storedUser) {
      window.location.href = '/dashboard';
    } else {
      window.location.href = '/auth';
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] flex items-center justify-center">
      <div className="text-center">
        <div className="text-8xl mb-6 animate-bounce">🚀</div>
        <h1 className="font-poppins font-bold text-5xl text-white mb-4">
          xPloreSpace
        </h1>
        <p className="font-inter text-xl text-white/80">
          Launching your space adventure...
        </p>
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');
        
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        
        .animate-bounce {
          animation: bounce 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
