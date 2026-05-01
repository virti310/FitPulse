import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Activity, Target, CheckCircle2 } from 'lucide-react';

const slides = [
  {
    icon: <Target size={64} color="var(--accent-primary)" />,
    title: "Track Your Routine",
    desc: "Stay on top of your daily habits, from morning coffee to hitting the gym."
  },
  {
    icon: <Activity size={64} color="var(--accent-secondary)" />,
    title: "Live Sensors",
    desc: "Monitor your heartbeat and count your steps directly from your mobile device."
  },
  {
    icon: <CheckCircle2 size={64} color="var(--accent-warning)" />,
    title: "Achieve Goals",
    desc: "Crush your checklist every day and watch your progress soar."
  }
];

const Tutorial = () => {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (current === slides.length - 1) {
      localStorage.setItem('fitpulse_tutorial_seen', 'true');
      navigate('/home');
    } else {
      setCurrent(c => c + 1);
    }
  };

  return (
    <div className="content-area" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100vh', padding: '2rem' }}>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            style={{ textAlign: 'center' }}
          >
            <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'center' }}>
              {slides[current].icon}
            </div>
            <h2 style={{ marginBottom: '1rem', fontSize: '2rem' }}>{slides[current].title}</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem' }}>{slides[current].desc}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div style={{ paddingBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
          {slides.map((_, idx) => (
            <div 
              key={idx} 
              style={{ 
                width: current === idx ? '24px' : '8px', 
                height: '8px', 
                borderRadius: '4px', 
                backgroundColor: current === idx ? 'var(--accent-primary)' : 'var(--bg-elevated)',
                transition: 'all 0.3s'
              }} 
            />
          ))}
        </div>
        
        <motion.button
          className="btn btn-primary"
          style={{ width: '100%', fontSize: '1.25rem', padding: '1rem' }}
          whileTap={{ scale: 0.95 }}
          onClick={handleNext}
        >
          {current === slides.length - 1 ? "Get Started" : "Next"}
        </motion.button>
      </div>
    </div>
  );
};

export default Tutorial;
