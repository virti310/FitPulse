import React from 'react';
import { motion } from 'framer-motion';
import { Moon, Zap, Battery, Activity } from 'lucide-react';

const Recovery = ({ userData }) => {
  // Simulate data based on time or goal for the demo
  const readinessScore = 82; // Example static score
  
  return (
    <motion.div
      className="content-area"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
    >
      <header style={{ marginBottom: '2rem', marginTop: '1rem', textAlign: 'center' }}>
        <h2>Sleep & Recovery</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Analyze your body's readiness to train.</p>
      </header>

      {/* Readiness Score */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '1.5rem', position: 'relative', overflow: 'hidden' }}>
        <h3 style={{ marginBottom: '1.5rem', zIndex: 2 }}>Daily Readiness Score</h3>
        
        <div style={{ position: 'relative', width: '150px', height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2 }}>
          <svg width="150" height="150" style={{ position: 'absolute', transform: 'rotate(-90deg)' }}>
            <circle cx="75" cy="75" r="65" stroke="rgba(255,255,255,0.1)" strokeWidth="12" fill="none" />
            <motion.circle 
              cx="75" cy="75" r="65" 
              stroke="#10b981" 
              strokeWidth="12" 
              fill="none" 
              strokeLinecap="round"
              initial={{ strokeDasharray: 408, strokeDashoffset: 408 }}
              animate={{ strokeDashoffset: 408 - (408 * (readinessScore / 100)) }}
              transition={{ duration: 1.5, type: 'spring' }}
            />
          </svg>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#10b981', lineHeight: 1 }}>{readinessScore}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Optimal</div>
          </div>
        </div>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem', zIndex: 2 }}>
          Your body is well-recovered. You are primed for an intense workout today!
        </p>

        {/* Glow effect */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, transparent 70%)', zIndex: 1 }} />
      </div>

      <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Moon size={24} color="#8b5cf6" /> Sleep Stages (Last Night)
      </h3>
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>7h 24m</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Total Time Asleep</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#8b5cf6' }}>85%</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Sleep Efficiency</div>
          </div>
        </div>

        {/* Visual Sleep Bar */}
        <div style={{ display: 'flex', height: '30px', borderRadius: '15px', overflow: 'hidden', marginBottom: '1rem' }}>
          <motion.div initial={{ width: 0 }} animate={{ width: '15%' }} transition={{ delay: 0.2 }} style={{ backgroundColor: '#ef4444' }} title="Awake" />
          <motion.div initial={{ width: 0 }} animate={{ width: '25%' }} transition={{ delay: 0.3 }} style={{ backgroundColor: '#3b82f6' }} title="REM" />
          <motion.div initial={{ width: 0 }} animate={{ width: '45%' }} transition={{ delay: 0.4 }} style={{ backgroundColor: '#8b5cf6' }} title="Light" />
          <motion.div initial={{ width: 0 }} animate={{ width: '15%' }} transition={{ delay: 0.5 }} style={{ backgroundColor: '#10b981' }} title="Deep" />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: 8, height: 8, backgroundColor: '#ef4444', borderRadius: '50%' }} /> Awake</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: 8, height: 8, backgroundColor: '#3b82f6', borderRadius: '50%' }} /> REM</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: 8, height: 8, backgroundColor: '#8b5cf6', borderRadius: '50%' }} /> Light</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: 8, height: 8, backgroundColor: '#10b981', borderRadius: '50%' }} /> Deep</span>
        </div>
      </div>

    </motion.div>
  );
};

export default Recovery;
