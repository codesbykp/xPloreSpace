import {
  Home,
  Rocket,
  Trophy,
  User,
  Star,
  Landmark,
  LogOut,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";

export default function SpaceSidebar({ user, currentPage, onNavigate }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: "dashboard", label: "My Mission", icon: Home },
    { id: "quiz", label: "Start Quiz", icon: Rocket },
    { id: "leaderboard", label: "Leaderboard", icon: Trophy },
    { id: "profile", label: "My Profile", icon: User },
    { id: "heritage", label: "Heritage Zone", icon: Landmark, locked: user?.total_osp < 1000 }
  ];

  const handleLogout = () => {
    localStorage.removeItem('xploreUser');
    window.location.href = '/auth';
  };

  const getRankName = (rank) => {
    const ranks = [
      "Space Cadet 🚀",
      "Star Student ⭐",
      "Lunar Explorer 🌙",
      "Solar Navigator ☀️",
      "Cosmic Pilot 🌌",
      "Galaxy Master 🌠",
      "Nebula Expert 🌈",
      "Constellation Pro ✨",
      "Universe Scholar 🔭",
      "Supernova Ace 💫",
      "Astronomy Legend 🏆"
    ];
    return ranks[rank] || "Space Explorer";
  };

  const SidebarContent = () => (
    <>
      {/* Brand Section */}
      <div className="mb-6">
        <h1 className="font-poppins font-bold text-2xl text-white flex items-center gap-2">
          <Rocket className="text-[#FFD166]" size={28} />
          xPloreSpace
        </h1>
      </div>

      {/* Profile Section */}
      <div className="bg-gradient-to-br from-[#6DCFF6]/20 to-[#F4976C]/20 rounded-2xl p-4 mb-6 border-2 border-[#6DCFF6]/30">
        <div className="flex items-center mb-3">
          <div className="w-12 h-12 bg-gradient-to-br from-[#FFD166] to-[#F4976C] rounded-full flex items-center justify-center text-2xl">
            {user?.avatar === 'astro-kid' ? '👨‍🚀' : user?.avatar === 'luna-robot' ? '🤖' : '🐶'}
          </div>
          <div className="ml-3 flex-1">
            <div className="font-poppins font-bold text-sm text-white">
              {user?.name || "Space Explorer"}
            </div>
            <div className="font-inter text-xs text-[#A5D8FF]">
              {getRankName(user?.current_rank || 0)}
            </div>
          </div>
        </div>
        <div className="bg-[#0f3460]/60 rounded-lg p-2">
          <div className="flex justify-between items-center">
            <span className="font-inter text-xs text-white/80">OSP Points</span>
            <span className="font-poppins font-bold text-lg text-[#FFD166]">
              {user?.total_osp || 0}
            </span>
          </div>
        </div>
      </div>

      {/* Main Menu */}
      <div className="mb-6">
        <h2 className="font-inter font-semibold text-xs text-white/60 mb-3 uppercase tracking-wider">
          Navigation
        </h2>
        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            const isLocked = item.locked;

            return (
              <button
                key={item.id}
                onClick={() => {
                  if (!isLocked) {
                    onNavigate(item.id);
                    setIsMobileMenuOpen(false);
                  }
                }}
                disabled={isLocked}
                className={`
                  w-full flex items-center px-4 py-3 rounded-xl transition-all duration-200
                  ${isActive 
                    ? 'bg-gradient-to-r from-[#6DCFF6] to-[#F4976C] text-white shadow-lg' 
                    : isLocked
                      ? 'text-white/40 cursor-not-allowed'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }
                `}
              >
                <Icon size={20} className="mr-3" />
                <span className="font-inter font-medium text-sm">{item.label}</span>
                {isLocked && (
                  <span className="ml-auto text-xs bg-white/10 px-2 py-1 rounded-full">
                    1000 OSP
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Logout Button */}
      <div className="mt-auto pt-6 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="w-full flex items-center px-4 py-3 rounded-xl text-white/80 hover:bg-red-500/20 hover:text-red-400 transition-all duration-200"
        >
          <LogOut size={20} className="mr-3" />
          <span className="font-inter font-medium text-sm">Logout</span>
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:flex w-64 bg-gradient-to-b from-[#1a1a2e] to-[#0f3460] text-white flex-col fixed left-0 top-0 h-full p-6 z-20">
        <SidebarContent />
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(true)}
        className="md:hidden fixed top-4 left-4 z-30 w-12 h-12 bg-gradient-to-br from-[#6DCFF6] to-[#F4976C] rounded-full flex items-center justify-center shadow-lg"
      >
        <Menu size={24} className="text-white" />
      </button>

      {/* Mobile Sidebar */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Sidebar Panel */}
          <div className="absolute left-0 top-0 h-full w-80 max-w-[85vw] bg-gradient-to-b from-[#1a1a2e] to-[#0f3460] p-6 flex flex-col">
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
            >
              <X size={20} className="text-white" />
            </button>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Decorative Stars */}
      <style jsx>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
      `}</style>
    </>
  );
}
