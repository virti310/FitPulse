import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Dashboard from './pages/Dashboard';
import Splash from './pages/Splash';
import Tutorial from './pages/Tutorial';
import ProfileSetup from './pages/ProfileSetup';
import Nutrition from './pages/Nutrition';
import Wellness from './pages/Wellness';
import Recovery from './pages/Recovery';
import Community from './pages/Community';
import Auth from './pages/Auth';
import BottomNav from './components/BottomNav';
import AICoach from './components/AICoach';

function App() {
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('fitpulse_auth') === 'true';
  });

  const [userData, setUserData] = useState(() => {
    const saved = localStorage.getItem('fitpulse_data');
    return saved ? JSON.parse(saved) : {
      name: '',
      dailyGoal: 500, // calories or active minutes
      progress: 0,
      activities: [],
      checklist: [], // Will be populated by Checklist component if empty
      profileComplete: false,
      level: 'beginner',
      goal: 'lose_weight',
      waterGlasses: 0,
      streak: 1
    };
  });

  useEffect(() => {
    localStorage.setItem('fitpulse_data', JSON.stringify(userData));
    localStorage.setItem('fitpulse_auth', isLoggedIn.toString());
  }, [userData, isLoggedIn]);

  const addActivity = (activity) => {
    setUserData(prev => ({
      ...prev,
      progress: prev.progress + activity.calories,
      activities: [activity, ...prev.activities]
    }));
  };

  return (
    <div className="app-container">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={!isLoggedIn ? <Splash /> : <Navigate to="/home" replace />} />
          <Route path="/auth" element={!isLoggedIn ? <Auth setIsLoggedIn={setIsLoggedIn} setUserData={setUserData} /> : <Navigate to="/home" replace />} />
          <Route path="/tutorial" element={isLoggedIn ? <Tutorial /> : <Navigate to="/auth" replace />} />
          <Route path="/profile" element={isLoggedIn ? <ProfileSetup userData={userData} setUserData={setUserData} /> : <Navigate to="/auth" replace />} />
          <Route path="/home" element={isLoggedIn ? <Dashboard userData={userData} setUserData={setUserData} /> : <Navigate to="/auth" replace />} />
          <Route path="/nutrition" element={isLoggedIn ? <Nutrition userData={userData} /> : <Navigate to="/auth" replace />} />
          <Route path="/wellness" element={isLoggedIn ? <Wellness userData={userData} setUserData={setUserData} /> : <Navigate to="/auth" replace />} />
          <Route path="/recovery" element={isLoggedIn ? <Recovery userData={userData} /> : <Navigate to="/auth" replace />} />
          <Route path="/community" element={isLoggedIn ? <Community /> : <Navigate to="/auth" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
      <BottomNav />
      {isLoggedIn && <AICoach />}
    </div>
  );
}

export default App;
