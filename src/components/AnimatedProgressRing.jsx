import React from 'react';
import { motion } from 'framer-motion';

const AnimatedProgressRing = ({ progress, goal, radius = 80, stroke = 12, unit = "" }) => {
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const safeProgress = Math.min(progress, goal);
  const strokeDashoffset = circumference - (safeProgress / goal) * circumference;

  return (
    <div style={{ position: 'relative', width: radius * 2, height: radius * 2, margin: '0 auto' }}>
      <svg
        height={radius * 2}
        width={radius * 2}
        style={{ transform: 'rotate(-90deg)' }}
      >
        {/* Background Ring */}
        <circle
          stroke="rgba(255, 255, 255, 0.1)"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        {/* Animated Progress Ring */}
        <motion.circle
          stroke="var(--accent-primary)"
          fill="transparent"
          strokeWidth={stroke}
          strokeLinecap="round"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, type: 'spring', bounce: 0.4 }}
          style={{
            strokeDasharray: circumference + ' ' + circumference,
            filter: 'drop-shadow(0 0 8px rgba(16, 185, 129, 0.6))'
          }}
        />
      </svg>
      <div 
        style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          width: '100%', 
          height: '100%', 
          display: 'flex', 
          flexDirection: 'column',
          alignItems: 'center', 
          justifyContent: 'center' 
        }}
      >
        <motion.span 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, type: 'spring' }}
          style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1 }}
        >
          {Math.floor((safeProgress / goal) * 100)}%
        </motion.span>
        <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          {progress} / {goal} {unit}
        </span>
      </div>
    </div>
  );
};

export default AnimatedProgressRing;
