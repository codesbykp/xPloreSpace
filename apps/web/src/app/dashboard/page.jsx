'use client';

import { useState, useEffect } from 'react';
import SpaceSidebar from '@/components/SpaceSidebar';
import DashboardHome from '@/components/DashboardHome';
import QuizPage from '@/components/QuizPage';
import LeaderboardPage from '@/components/LeaderboardPage';
import ProfilePage from '@/components/ProfilePage';
import HeritagePage from '@/components/HeritagePage';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem('xploreUser');
    if (!storedUser) {
      window.location.href = '/auth';
      return;
    }
    setUser(JSON.parse(storedUser));
    setLoading(false);
  }, []);

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  const updateUser = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem('xploreUser', JSON.stringify(updatedUser));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] flex items-center justify-center">
        <div className="text-white font-poppins text-xl">Loading your space adventure...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F7F9FC] to-[#E8F4FF]">
      <SpaceSidebar user={user} currentPage={currentPage} onNavigate={handleNavigate} />
      
      <div className="md:ml-64 min-h-screen">
        {currentPage === 'dashboard' && <DashboardHome user={user} onNavigate={handleNavigate} />}
        {currentPage === 'quiz' && <QuizPage user={user} updateUser={updateUser} />}
        {currentPage === 'leaderboard' && <LeaderboardPage user={user} />}
        {currentPage === 'profile' && <ProfilePage user={user} updateUser={updateUser} />}
        {currentPage === 'heritage' && <HeritagePage user={user} />}
      </div>

      {/* Global Fonts */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');
        
        .font-inter {
          font-family: 'Inter', sans-serif;
        }
        
        .font-poppins {
          font-family: 'Poppins', sans-serif;
        }
      `}</style>
    </div>
  );
}
