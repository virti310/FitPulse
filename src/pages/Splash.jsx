import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Activity } from 'lucide-react';

const Splash = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const hasSeenTutorial = localStorage.getItem('fitpulse_tutorial_seen');
    const timer = setTimeout(() => {
      if (hasSeenTutorial) {
        navigate('/home');
      } else {
        navigate('/auth');
      }
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex-center" style={{ height: '100vh', backgroundColor: 'var(--bg-dark)', flexDirection: 'column' }}>
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, type: 'spring', bounce: 0.5 }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <Activity size={80} color="var(--accent-primary)" />
        </motion.div>
        <motion.h1 
          className="text-gradient"
          style={{ fontSize: '3rem', marginTop: '1rem', letterSpacing: '-0.05em' }}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          FitPulse
        </motion.h1>
      </motion.div>
    </div>
  );
};

export default Splash;
