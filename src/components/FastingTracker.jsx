import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Flame, Info } from 'lucide-react';

const FastingTracker = () => {
  const [isFasting, setIsFasting] = useState(false);
  const [progress, setProgress] = useState(0); // 0 to 100

  // Mock progress animation when fasting starts
  useEffect(() => {
    let interval;
    if (isFasting) {
      // jump to 75% to simulate being 12 hours into a 16 hour fast for visual effect
      setProgress(75);
      interval = setInterval(() => {
        setProgress(prev => (prev < 100 ? prev + 1 : 100));
      }, 5000);
    } else {
      setProgress(0);
    }
    return () => clearInterval(interval);
  }, [isFasting]);

  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="bento-item large" style={{ background: 'linear-gradient(135deg, rgba(249, 115, 22, 0.1), rgba(0,0,0,0.4))', border: '1px solid rgba(249, 115, 22, 0.2)', alignItems: 'center', textAlign: 'center' }}>
      <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#fff', width: '100%' }}>
        <Clock color="#f97316" /> Intermittent Fasting
      </h3>

      <div style={{ position: 'relative', width: '160px', height: '160px', marginBottom: '1rem' }}>
        <svg width="160" height="160" style={{ transform: 'rotate(-90deg)' }}>
          {/* Background Ring */}
          <circle cx="80" cy="80" r={radius} stroke="rgba(255,255,255,0.1)" strokeWidth="12" fill="none" />
          {/* Progress Ring */}
          <motion.circle
            cx="80"
            cy="80"
            r={radius}
            stroke="url(#fasting-gradient)"
            strokeWidth="12"
            fill="none"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="fasting-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#fbbf24" />
            </linearGradient>
          </defs>
        </svg>

        {/* Inner Text */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          {isFasting ? (
            <>
              <span style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#fff' }}>12:05</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>ELAPSED</span>
            </>
          ) : (
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--text-muted)' }}>16:8 Plan</span>
          )}
        </div>
      </div>

      {isFasting && progress > 50 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#f97316', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '1rem', background: 'rgba(249, 115, 22, 0.1)', padding: '6px 12px', borderRadius: '20px' }}>
          <Flame size={14} /> Fat Burning Zone
        </motion.div>
      )}

      <button 
        onClick={() => setIsFasting(!isFasting)}
        className="btn" 
        style={{ width: '100%', background: isFasting ? 'rgba(255,255,255,0.1)' : '#f97316', color: '#fff', border: 'none', padding: '12px', borderRadius: '12px', fontWeight: 'bold' }}
      >
        {isFasting ? 'End Fast' : 'Start Fasting (16:8)'}
      </button>

      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
        <Info size={12} /> Next eating window at 12:00 PM
      </p>
    </div>
  );
};

export default FastingTracker;
