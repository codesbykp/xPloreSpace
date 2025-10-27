'use client';

import { useState } from 'react';
import { User, Edit2, Save, Award } from 'lucide-react';

export default function ProfilePage({ user, updateUser }) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [selectedAvatar, setSelectedAvatar] = useState(user?.avatar || 'astro-kid');
  const [saving, setSaving] = useState(false);

  const avatars = [
    { id: 'astro-kid', emoji: '👨‍🚀', name: 'Astro Kid' },
    { id: 'luna-robot', emoji: '🤖', name: 'Luna Robot' },
    { id: 'orbit-dog', emoji: '🐶', name: 'Orbit Dog' }
  ];

  const handleSave = async () => {
    setSaving(true);
    try {
      const response = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          name,
          avatar: selectedAvatar
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        updateUser(data.user);
        setIsEditing(false);
      }
    } catch (error) {
      console.error('Failed to update profile:', error);
    } finally {
      setSaving(false);
    }
  };

  const getRankName = (rank) => {
    const ranks = [
      "Space Cadet", "Star Student", "Lunar Explorer", "Solar Navigator",
      "Cosmic Pilot", "Galaxy Master", "Nebula Expert", "Constellation Pro",
      "Universe Scholar", "Supernova Ace", "Astronomy Legend"
    ];
    return ranks[rank] || "Space Explorer";
  };

  return (
    <div className="p-6 md:p-8 pb-20 md:pb-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="text-6xl mb-4">👤</div>
        <h1 className="font-poppins font-bold text-4xl text-[#1a1a2e] mb-2">
          My Profile
        </h1>
        <p className="font-inter text-lg text-[#6B7280]">
          Your space explorer profile
        </p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-3xl p-8 shadow-xl mb-6">
        <div className="flex justify-end mb-4">
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-[#6DCFF6] to-[#F4976C] text-white px-6 py-3 rounded-full font-inter font-semibold hover:scale-105 transition-all"
            >
              <Edit2 size={18} />
              Edit Profile
            </button>
          ) : (
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setIsEditing(false);
                  setName(user.name);
                  setSelectedAvatar(user.avatar);
                }}
                className="px-6 py-3 rounded-full font-inter font-semibold bg-gray-200 text-gray-700 hover:bg-gray-300 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 bg-gradient-to-r from-[#06D6A0] to-[#6DCFF6] text-white px-6 py-3 rounded-full font-inter font-semibold hover:scale-105 transition-all disabled:opacity-50"
              >
                <Save size={18} />
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          )}
        </div>

        {/* Avatar Section */}
        <div className="text-center mb-8">
          <div className="inline-block">
            <div className="w-32 h-32 bg-gradient-to-br from-[#FFD166] to-[#F4976C] rounded-full flex items-center justify-center text-6xl mb-4 mx-auto">
              {avatars.find(a => a.id === selectedAvatar)?.emoji}
            </div>
            {isEditing && (
              <div className="flex justify-center gap-3 mt-4">
                {avatars.map((avatar) => (
                  <button
                    key={avatar.id}
                    onClick={() => setSelectedAvatar(avatar.id)}
                    className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl transition-all ${
                      selectedAvatar === avatar.id
                        ? 'bg-gradient-to-br from-[#6DCFF6] to-[#F4976C] scale-110 shadow-lg'
                        : 'bg-gray-100 hover:bg-gray-200'
                    }`}
                  >
                    {avatar.emoji}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Name */}
        <div className="text-center mb-6">
          {isEditing ? (
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="text-center font-poppins font-bold text-3xl text-[#1a1a2e] bg-gray-50 px-6 py-3 rounded-xl border-2 border-[#6DCFF6] focus:outline-none focus:ring-2 focus:ring-[#6DCFF6]"
              placeholder="Your Name"
            />
          ) : (
            <h2 className="font-poppins font-bold text-3xl text-[#1a1a2e]">
              {user?.name}
            </h2>
          )}
          <p className="font-inter text-lg text-[#6B7280] mt-2">
            {user?.email}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-gradient-to-br from-[#6DCFF6]/20 to-[#A5D8FF]/20 rounded-2xl p-6 text-center">
            <div className="text-4xl mb-2">⭐</div>
            <div className="font-poppins font-bold text-2xl text-[#1a1a2e] mb-1">
              {user?.total_osp || 0}
            </div>
            <div className="font-inter text-sm text-[#6B7280]">
              Total OSP
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#FFD166]/20 to-[#F4976C]/20 rounded-2xl p-6 text-center">
            <div className="text-4xl mb-2">🚀</div>
            <div className="font-poppins font-bold text-2xl text-[#1a1a2e] mb-1">
              {getRankName(user?.current_rank || 0)}
            </div>
            <div className="font-inter text-sm text-[#6B7280]">
              Current Rank
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#F4976C]/20 to-[#FF6B9D]/20 rounded-2xl p-6 text-center">
            <div className="text-4xl mb-2">🎯</div>
            <div className="font-poppins font-bold text-2xl text-[#1a1a2e] mb-1">
              {(user?.current_level || 0) + 1}/5
            </div>
            <div className="font-inter text-sm text-[#6B7280]">
              Current Level
            </div>
          </div>
        </div>
      </div>

      {/* Achievement Badges */}
      <div className="bg-white rounded-3xl p-8 shadow-xl">
        <div className="flex items-center gap-3 mb-6">
          <Award className="text-[#FFD166]" size={32} />
          <h3 className="font-poppins font-bold text-2xl text-[#1a1a2e]">
            Your Achievements
          </h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {/* Default badges - in a real app, these would be fetched from the API */}
          <div className="bg-gradient-to-br from-[#6DCFF6]/10 to-[#F4976C]/10 rounded-2xl p-6 text-center border-2 border-[#6DCFF6]/30">
            <div className="text-5xl mb-3">🏅</div>
            <p className="font-poppins font-bold text-sm text-[#1a1a2e]">Space Cadet</p>
            <p className="font-inter text-xs text-[#6B7280] mt-1">Welcome badge</p>
          </div>

          {user?.total_osp >= 100 && (
            <div className="bg-gradient-to-br from-[#FFD166]/10 to-[#F4976C]/10 rounded-2xl p-6 text-center border-2 border-[#FFD166]/30">
              <div className="text-5xl mb-3">⭐</div>
              <p className="font-poppins font-bold text-sm text-[#1a1a2e]">Solar Star</p>
              <p className="font-inter text-xs text-[#6B7280] mt-1">100 OSP earned</p>
            </div>
          )}

          {user?.total_osp >= 1000 && (
            <div className="bg-gradient-to-br from-[#F4976C]/10 to-[#FF6B9D]/10 rounded-2xl p-6 text-center border-2 border-[#F4976C]/30">
              <div className="text-5xl mb-3">🏛️</div>
              <p className="font-poppins font-bold text-sm text-[#1a1a2e]">Heritage Hero</p>
              <p className="font-inter text-xs text-[#6B7280] mt-1">Unlocked Heritage Zone</p>
            </div>
          )}

          {/* Locked badges */}
          {user?.total_osp < 100 && (
            <div className="bg-gray-100 rounded-2xl p-6 text-center border-2 border-dashed border-gray-300 opacity-60">
              <div className="text-5xl mb-3">🔒</div>
              <p className="font-poppins font-bold text-sm text-gray-500">Solar Star</p>
              <p className="font-inter text-xs text-gray-400 mt-1">Reach 100 OSP</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
