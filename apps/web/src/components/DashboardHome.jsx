import { Rocket, Star, Trophy, Target, Sparkles } from 'lucide-react';

export default function DashboardHome({ user, onNavigate }) {
  const getRankName = (rank) => {
    const ranks = [
      { name: "Space Cadet", emoji: "🚀", color: "#6DCFF6" },
      { name: "Star Student", emoji: "⭐", color: "#FFD166" },
      { name: "Lunar Explorer", emoji: "🌙", color: "#A5D8FF" },
      { name: "Solar Navigator", emoji: "☀️", color: "#F4976C" },
      { name: "Cosmic Pilot", emoji: "🌌", color: "#9D4EDD" },
      { name: "Galaxy Master", emoji: "🌠", color: "#06D6A0" },
      { name: "Nebula Expert", emoji: "🌈", color: "#FF6B9D" },
      { name: "Constellation Pro", emoji: "✨", color: "#4CC9F0" },
      { name: "Universe Scholar", emoji: "🔭", color: "#FFB703" },
      { name: "Supernova Ace", emoji: "💫", color: "#F72585" },
      { name: "Astronomy Legend", emoji: "🏆", color: "#7209B7" }
    ];
    return ranks[rank] || ranks[0];
  };

  const currentRank = getRankName(user?.current_rank || 0);
  const nextRank = getRankName((user?.current_rank || 0) + 1);
  const progressToNextRank = ((user?.current_level || 0) / 5) * 100;

  const stats = [
    {
      label: "Current Rank",
      value: currentRank.name,
      icon: Star,
      color: currentRank.color,
      emoji: currentRank.emoji
    },
    {
      label: "Total OSP",
      value: user?.total_osp || 0,
      icon: Sparkles,
      color: "#FFD166",
      emoji: "✨"
    },
    {
      label: "Current Level",
      value: `Level ${(user?.current_level || 0) + 1}/5`,
      icon: Target,
      color: "#6DCFF6",
      emoji: "🎯"
    },
    {
      label: "Next Rank",
      value: nextRank.name,
      icon: Trophy,
      color: nextRank.color,
      emoji: nextRank.emoji
    }
  ];

  return (
    <div className="p-6 md:p-8 pb-20 md:pb-8">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="font-poppins font-bold text-3xl md:text-4xl text-[#1a1a2e] mb-2">
          Welcome back, {user?.name}! 👋
        </h1>
        <p className="font-inter text-lg text-[#6B7280]">
          Ready to explore the cosmos today?
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-1 border-2 border-transparent hover:border-[#6DCFF6]/30"
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                  style={{ backgroundColor: `${stat.color}20` }}
                >
                  {stat.emoji}
                </div>
                <Icon size={20} style={{ color: stat.color }} />
              </div>
              <div className="font-poppins font-bold text-2xl text-[#1a1a2e] mb-1">
                {stat.value}
              </div>
              <div className="font-inter text-sm text-[#6B7280]">
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress Card */}
      <div className="bg-gradient-to-br from-[#6DCFF6] to-[#F4976C] rounded-2xl p-8 text-white mb-8 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-poppins font-bold text-2xl mb-2">
              Your Learning Journey
            </h2>
            <p className="font-inter text-white/90">
              Keep going! You're doing amazing! 🌟
            </p>
          </div>
          <div className="hidden md:block text-6xl">
            {currentRank.emoji}
          </div>
        </div>

        <div className="bg-white/20 rounded-full h-4 mb-3 overflow-hidden">
          <div
            className="bg-white h-full rounded-full transition-all duration-500"
            style={{ width: `${progressToNextRank}%` }}
          />
        </div>

        <div className="flex justify-between items-center">
          <span className="font-inter text-sm">
            {user?.current_level || 0}/5 levels in {currentRank.name}
          </span>
          <span className="font-inter text-sm">
            Next: {nextRank.name}
          </span>
        </div>
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Start Quiz Card */}
        <div
          onClick={() => onNavigate('quiz')}
          className="bg-gradient-to-br from-[#FFD166] to-[#F4976C] rounded-2xl p-8 cursor-pointer hover:scale-105 transition-all duration-200 shadow-lg"
        >
          <div className="text-5xl mb-4">🚀</div>
          <h3 className="font-poppins font-bold text-2xl text-white mb-2">
            Continue Learning
          </h3>
          <p className="font-inter text-white/90 mb-4">
            Answer fun space questions and earn OSP points!
          </p>
          <div className="bg-white/20 rounded-full px-4 py-2 inline-block">
            <span className="font-poppins font-semibold text-white text-sm">
              Start Quiz →
            </span>
          </div>
        </div>

        {/* Leaderboard Card */}
        <div
          onClick={() => onNavigate('leaderboard')}
          className="bg-gradient-to-br from-[#A5D8FF] to-[#6DCFF6] rounded-2xl p-8 cursor-pointer hover:scale-105 transition-all duration-200 shadow-lg"
        >
          <div className="text-5xl mb-4">🏆</div>
          <h3 className="font-poppins font-bold text-2xl text-white mb-2">
            Check Leaderboard
          </h3>
          <p className="font-inter text-white/90 mb-4">
            See how you rank against other space explorers!
          </p>
          <div className="bg-white/20 rounded-full px-4 py-2 inline-block">
            <span className="font-poppins font-semibold text-white text-sm">
              View Rankings →
            </span>
          </div>
        </div>
      </div>

      {/* Heritage Zone Teaser */}
      {user?.total_osp < 1000 && (
        <div className="bg-white rounded-2xl p-8 border-2 border-dashed border-[#F4976C] shadow-lg">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="text-6xl">🏛️</div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="font-poppins font-bold text-2xl text-[#1a1a2e] mb-2">
                Odisha Heritage Zone
              </h3>
              <p className="font-inter text-[#6B7280] mb-3">
                Unlock this special zone at 1000 OSP to explore Odisha's rich cultural heritage!
              </p>
              <div className="bg-gradient-to-r from-[#6DCFF6]/20 to-[#F4976C]/20 rounded-full px-4 py-2 inline-block">
                <span className="font-poppins font-semibold text-[#F4976C]">
                  {1000 - (user?.total_osp || 0)} OSP to unlock
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {user?.total_osp >= 1000 && (
        <div
          onClick={() => onNavigate('heritage')}
          className="bg-gradient-to-br from-[#F4976C] to-[#FFD166] rounded-2xl p-8 cursor-pointer hover:scale-105 transition-all duration-200 shadow-lg"
        >
          <div className="text-6xl mb-4">🏛️✨</div>
          <h3 className="font-poppins font-bold text-2xl text-white mb-2">
            Heritage Zone Unlocked!
          </h3>
          <p className="font-inter text-white/90 mb-4">
            Explore Odisha's beautiful art, crafts, and culture!
          </p>
          <div className="bg-white/20 rounded-full px-4 py-2 inline-block">
            <span className="font-poppins font-semibold text-white text-sm">
              Explore Now →
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
