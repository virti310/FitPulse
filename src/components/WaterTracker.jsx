import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Droplet, Plus } from 'lucide-react';

const WaterTracker = ({ waterGlasses, onUpdate, isBento }) => {
  const goal = 8; // 8 glasses ~ 2 liters
  const current = Math.min(waterGlasses || 0, goal);
  const fillPercentage = (current / goal) * 100;

  const handleAdd = () => {
    onUpdate((waterGlasses || 0) + 1);
  };

  return (
    <div className={isBento ? "" : "card"} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', overflow: 'hidden', padding: isBento ? '1.25rem' : '' }}>
      <div className="flex-between" style={{ zIndex: 10 }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Droplet color="#3b82f6" />
          Hydration
        </h3>
        <span style={{ fontWeight: 'bold', color: '#3b82f6' }}>{current} / {goal} Glasses</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', zIndex: 10 }}>
        
        {/* Visual Bottle Fill */}
        <div style={{ 
          width: '60px', 
          height: '140px', 
          border: '3px solid rgba(255,255,255,0.1)', 
          borderRadius: '16px',
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: 'rgba(0,0,0,0.2)'
        }}>
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: `${fillPercentage}%` }}
            transition={{ type: 'spring', bounce: 0.4 }}
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              backgroundColor: '#3b82f6',
              borderTopLeftRadius: fillPercentage === 100 ? '12px' : '0',
              borderTopRightRadius: fillPercentage === 100 ? '12px' : '0',
              boxShadow: '0 -2px 10px rgba(59, 130, 246, 0.5)'
            }}
          />
        </div>

        {/* Info & Action */}
        <div style={{ flex: 1 }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1rem' }}>
            {current >= goal ? "Great job! You reached your goal." : "Stay hydrated! Tap to log a glass of water."}
          </p>
          <motion.button 
            whileTap={{ scale: 0.95 }}
            onClick={handleAdd}
            className="btn btn-wide"
            style={{ backgroundColor: '#3b82f6', color: '#fff', border: 'none', display: 'flex', justifyContent: 'center' }}
          >
            <Plus size={20} /> Add 250ml
          </motion.button>
        </div>
      </div>

      {/* Subtle Background Wave */}
      <motion.div
        animate={{ x: [-50, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
        style={{
          position: 'absolute',
          bottom: -20,
          left: 0,
          right: -50,
          height: '40px',
          background: 'radial-gradient(ellipse at top, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
          zIndex: 1
        }}
      />
    </div>
  );
};

export default WaterTracker;
