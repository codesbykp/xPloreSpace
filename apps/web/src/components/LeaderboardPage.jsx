'use client';

import { useState, useEffect } from 'react';
import { Trophy, Star, Medal } from 'lucide-react';

export default function LeaderboardPage({ user }) {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = async () => {
    try {
      const response = await fetch('/api/leaderboard?limit=20');
      const data = await response.json();
      
      if (response.ok) {
        setLeaderboard(data.leaderboard);
      }
    } catch (error) {
      console.error('Failed to load leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRankEmoji = (position) => {
    if (position === 0) return '🥇';
    if (position === 1) return '🥈';
    if (position === 2) return '🥉';
    return `#${position + 1}`;
  };

  const getRankColor = (position) => {
    if (position === 0) return 'from-[#FFD700] to-[#FFA500]';
    if (position === 1) return 'from-[#C0C0C0] to-[#A9A9A9]';
    if (position === 2) return 'from-[#CD7F32] to-[#B87333]';
    return 'from-[#6DCFF6] to-[#A5D8FF]';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">🏆</div>
          <p className="font-poppins text-xl text-[#1a1a2e]">Loading rankings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 pb-20 md:pb-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="text-6xl mb-4">🏆</div>
        <h1 className="font-poppins font-bold text-4xl text-[#1a1a2e] mb-2">
          Space Explorer Leaderboard
        </h1>
        <p className="font-inter text-lg text-[#6B7280]">
          See how you rank among the best explorers!
        </p>
      </div>

      {/* Top 3 Podium */}
      {leaderboard.length >= 3 && (
        <div className="grid grid-cols-3 gap-4 mb-8">
          {/* 2nd Place */}
          <div className="flex flex-col items-center pt-8">
            <div className="bg-gradient-to-br from-[#C0C0C0] to-[#A9A9A9] w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center text-3xl mb-3 shadow-lg">
              {leaderboard[1].avatar === 'astro-kid' ? '👨‍🚀' : leaderboard[1].avatar === 'luna-robot' ? '🤖' : '🐶'}
            </div>
            <div className="text-3xl mb-2">🥈</div>
            <p className="font-poppins font-bold text-sm text-[#1a1a2e] text-center">
              {leaderboard[1].name}
            </p>
            <div className="bg-gradient-to-r from-[#C0C0C0] to-[#A9A9A9] text-white rounded-full px-3 py-1 mt-2">
              <span className="font-inter font-bold text-sm">{leaderboard[1].total_osp} OSP</span>
            </div>
          </div>

          {/* 1st Place */}
          <div className="flex flex-col items-center">
            <div className="text-4xl mb-2">👑</div>
            <div className="bg-gradient-to-br from-[#FFD700] to-[#FFA500] w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center text-4xl mb-3 shadow-xl border-4 border-white">
              {leaderboard[0].avatar === 'astro-kid' ? '👨‍🚀' : leaderboard[0].avatar === 'luna-robot' ? '🤖' : '🐶'}
            </div>
            <div className="text-4xl mb-2">🥇</div>
            <p className="font-poppins font-bold text-base text-[#1a1a2e] text-center">
              {leaderboard[0].name}
            </p>
            <div className="bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-white rounded-full px-4 py-1.5 mt-2">
              <span className="font-inter font-bold text-base">{leaderboard[0].total_osp} OSP</span>
            </div>
          </div>

          {/* 3rd Place */}
          <div className="flex flex-col items-center pt-8">
            <div className="bg-gradient-to-br from-[#CD7F32] to-[#B87333] w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center text-3xl mb-3 shadow-lg">
              {leaderboard[2].avatar === 'astro-kid' ? '👨‍🚀' : leaderboard[2].avatar === 'luna-robot' ? '🤖' : '🐶'}
            </div>
            <div className="text-3xl mb-2">🥉</div>
            <p className="font-poppins font-bold text-sm text-[#1a1a2e] text-center">
              {leaderboard[2].name}
            </p>
            <div className="bg-gradient-to-r from-[#CD7F32] to-[#B87333] text-white rounded-full px-3 py-1 mt-2">
              <span className="font-inter font-bold text-sm">{leaderboard[2].total_osp} OSP</span>
            </div>
          </div>
        </div>
      )}

      {/* Full Leaderboard List */}
      <div className="space-y-3">
        {leaderboard.slice(3).map((player, index) => {
          const position = index + 3;
          const isCurrentUser = player.id === user.id;

          return (
            <div
              key={player.id}
              className={`bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-between ${
                isCurrentUser ? 'ring-2 ring-[#6DCFF6] bg-gradient-to-r from-[#6DCFF6]/10 to-[#F4976C]/10' : ''
              }`}
            >
              <div className="flex items-center gap-4 flex-1">
                <div className="w-10 h-10 bg-gradient-to-br from-[#A5D8FF] to-[#6DCFF6] rounded-full flex items-center justify-center font-poppins font-bold text-white">
                  #{position + 1}
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-[#FFD166] to-[#F4976C] rounded-full flex items-center justify-center text-2xl">
                  {player.avatar === 'astro-kid' ? '👨‍🚀' : player.avatar === 'luna-robot' ? '🤖' : '🐶'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-poppins font-bold text-base text-[#1a1a2e] truncate">
                    {player.name}
                    {isCurrentUser && <span className="ml-2 text-[#6DCFF6]">(You)</span>}
                  </p>
                  <p className="font-inter text-xs text-[#6B7280]">
                    Rank {player.current_rank + 1}
                  </p>
                </div>
              </div>
              <div className="bg-gradient-to-r from-[#FFD166]/20 to-[#F4976C]/20 rounded-full px-4 py-2">
                <span className="font-poppins font-bold text-lg text-[#F4976C]">
                  {player.total_osp}
                </span>
                <span className="font-inter text-xs text-[#6B7280] ml-1">OSP</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Current User's Rank (if not in top 20) */}
      {!leaderboard.find(p => p.id === user.id) && (
        <div className="mt-6 bg-gradient-to-r from-[#6DCFF6] to-[#F4976C] rounded-2xl p-6 text-white">
          <p className="font-inter text-sm mb-2 opacity-90">Your Ranking</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl">
                {user.avatar === 'astro-kid' ? '👨‍🚀' : user.avatar === 'luna-robot' ? '🤖' : '🐶'}
              </div>
              <div>
                <p className="font-poppins font-bold text-lg">{user.name}</p>
                <p className="font-inter text-sm opacity-90">Keep going to climb higher!</p>
              </div>
            </div>
            <div>
              <p className="font-poppins font-bold text-2xl">{user.total_osp}</p>
              <p className="font-inter text-xs opacity-90">OSP</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
