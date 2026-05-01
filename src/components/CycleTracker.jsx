import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Droplets, Wind, Activity, Zap } from 'lucide-react';

const CYCLE_PHASES = {
  menstrual: {
    days: '1-5',
    title: 'Menstrual Phase',
    icon: Droplets,
    color: '#ef4444',
    diet: 'Iron-rich foods (spinach, lentils, red meat), dark chocolate, and warm teas.',
    workout: 'Active recovery, light walking, or gentle yoga. Avoid high-intensity workouts.'
  },
  follicular: {
    days: '6-14',
    title: 'Follicular Phase',
    icon: Wind,
    color: '#3b82f6',
    diet: 'Fresh vegetables, lean proteins, and complex carbohydrates to support rising energy.',
    workout: 'High energy! Great time for HIIT, heavy lifting, or trying new challenging workouts.'
  },
  ovulation: {
    days: '15-17',
    title: 'Ovulation Phase',
    icon: Zap,
    color: '#f59e0b',
    diet: 'Anti-inflammatory foods, lots of water, and cruciferous vegetables.',
    workout: 'Peak energy levels. Best time for personal records (PRs) and intense cardio.'
  },
  luteal: {
    days: '18-28',
    title: 'Luteal Phase',
    icon: Activity,
    color: '#8b5cf6',
    diet: 'Magnesium-rich foods, complex carbs to curb cravings, and healthy fats.',
    workout: 'Energy starts dropping. Transition from moderate intensity to Pilates and stretching.'
  }
};

const CycleTracker = () => {
  const [currentDay, setCurrentDay] = useState(12); // Mock current day of cycle
  const [showSettings, setShowSettings] = useState(false);

  // Determine current phase based on day
  const getPhase = (day) => {
    if (day <= 5) return 'menstrual';
    if (day <= 14) return 'follicular';
    if (day <= 17) return 'ovulation';
    return 'luteal';
  };

  const phaseKey = getPhase(currentDay);
  const phaseData = CYCLE_PHASES[phaseKey];
  const Icon = phaseData.icon;

  // Calculate progress for the 28-day circle
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (currentDay / 28) * circumference;

  return (
    <div className="bento-item large" style={{ background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.1), rgba(0,0,0,0.4))', border: '1px solid rgba(236, 72, 153, 0.2)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ec4899', margin: 0 }}>
          <Calendar size={20} /> Cycle & Hormone Sync
        </h3>
        <button onClick={() => setShowSettings(!showSettings)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.85rem' }}>
          Edit Day
        </button>
      </div>

      {showSettings && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ marginBottom: '1rem' }}>
          <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>What day of your cycle are you on?</label>
          <input 
            type="range" 
            min="1" 
            max="28" 
            value={currentDay}
            onChange={(e) => setCurrentDay(Number(e.target.value))}
            style={{ width: '100%', accentColor: '#ec4899' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            <span>Day 1</span>
            <span>Day 28</span>
          </div>
        </motion.div>
      )}

      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', marginBottom: '1.5rem' }}>
        {/* Progress Circle */}
        <div style={{ position: 'relative', width: '120px', height: '120px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <svg width="120" height="120" style={{ transform: 'rotate(-90deg)', position: 'absolute' }}>
            <circle cx="60" cy="60" r={radius} stroke="rgba(255,255,255,0.1)" strokeWidth="8" fill="none" />
            <motion.circle
              cx="60" cy="60" r={radius}
              stroke={phaseData.color}
              strokeWidth="8" fill="none"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1, ease: "easeOut" }}
              strokeLinecap="round"
            />
          </svg>
          <div style={{ textAlign: 'center', zIndex: 10 }}>
            <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#fff', lineHeight: 1 }}>{currentDay}</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>DAY</div>
          </div>
        </div>

        {/* Phase Info */}
        <div style={{ flex: 1 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: `${phaseData.color}20`, color: phaseData.color, padding: '4px 12px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px' }}>
            <Icon size={14} /> {phaseData.title}
          </div>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Hormonal shifts require different approaches. Here is your personalized daily advice.
          </p>
        </div>
      </div>

      {/* Recommendations */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '12px' }}>
          <strong style={{ display: 'block', color: '#fff', fontSize: '0.9rem', marginBottom: '4px' }}>Recommended Diet</strong>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{phaseData.diet}</span>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '12px' }}>
          <strong style={{ display: 'block', color: '#fff', fontSize: '0.9rem', marginBottom: '4px' }}>Recommended Workout</strong>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{phaseData.workout}</span>
        </div>
      </div>

    </div>
  );
};

export default CycleTracker;
