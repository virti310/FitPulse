import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Wind, Droplets, Sun, Moon, Info, Settings2, ArrowRight } from 'lucide-react';
import CycleTracker from '../components/CycleTracker';

// --- PERSONALIZED KNOWLEDGE & TIPS ---
const TIPS_BY_SKIN = {
  dry: [
    "Dry Skin Tip: Apply your moisturizer while your skin is still slightly damp to lock in maximum hydration.",
    "Dry Skin Tip: Avoid hot showers! They strip your skin of natural oils. Stick to lukewarm water.",
    "Dry Skin Tip: Look for ingredients like Hyaluronic Acid and Ceramides to repair your skin barrier."
  ],
  oily: [
    "Oily Skin Tip: Don't skip moisturizer! If you do, your skin might overcompensate by producing even more oil.",
    "Oily Skin Tip: Salicylic Acid is your best friend. It penetrates deep into pores to dissolve excess sebum.",
    "Oily Skin Tip: Always double-cleanse at night, especially if you wear SPF or makeup during the day."
  ],
  combo: [
    "Combo Skin Tip: Multi-masking is key! Use a clay mask on your oily T-zone and a hydrating mask on your cheeks.",
    "Combo Skin Tip: A lightweight gel-cream moisturizer is usually the perfect balance for combination skin.",
    "Combo Skin Tip: Exfoliate 1-2 times a week to keep your pores clear without drying out your cheeks."
  ]
};

const TIPS_BY_BODY = {
  recovery: [
    "Recovery Tip: Try foam rolling your IT bands and calves for 5 minutes before bed to reduce muscle stiffness.",
    "Recovery Tip: Magnesium supplements or Epsom salt baths can significantly improve deep muscle recovery.",
    "Recovery Tip: Sleep is the ultimate recovery tool. Aim for 7-9 hours to let your muscles rebuild."
  ],
  flexibility: [
    "Flexibility Tip: Static stretching is best done AFTER a workout when your muscles are already warm.",
    "Flexibility Tip: Try doing a 5-minute yoga flow first thing in the morning to wake up your spine.",
    "Flexibility Tip: Consistency beats intensity. Stretching 5 minutes every day is better than 1 hour a week."
  ]
};

const GENERAL_TIPS = [
  "Did you know? Drinking 500ml of cold water boosts your metabolism by 30% for about an hour.",
  "The 4-7-8 breathing technique acts as a natural tranquilizer for the nervous system."
];

// --- PERSONALIZED ROUTINES ---
const generateRoutine = (skinType, bodyFocus) => {
  const routine = [
    // AM
    { id: 'am_cleanse', label: skinType === 'dry' ? 'Hydrating Milky Cleanser' : skinType === 'oily' ? 'Gel Cleanser' : 'Gentle Foaming Cleanser', type: 'am', completed: false },
    { id: 'am_spf', label: 'Apply SPF 30+', type: 'am', completed: false },
    // BODY
    { id: 'body_main', label: bodyFocus === 'recovery' ? '5 Min Foam Rolling' : '10 Min Yoga Flow', type: 'body', completed: false },
    { id: 'body_hydrate', label: 'Full Body Lotion', type: 'body', completed: false },
    // PM
    { id: 'pm_cleanse', label: 'Double Cleanse', type: 'pm', completed: false },
    { id: 'pm_treat', label: skinType === 'dry' ? 'Hydrating Serum' : skinType === 'oily' ? 'BHA Liquid Exfoliant' : 'Niacinamide Serum', type: 'pm', completed: false },
    { id: 'pm_moisturize', label: skinType === 'dry' ? 'Rich Ceramide Night Cream' : 'Lightweight Gel Moisturizer', type: 'pm', completed: false }
  ];
  return routine;
};

const Wellness = ({ userData }) => {
  // Check if user has completed the questionnaire
  const hasCompletedSetup = localStorage.getItem('fitpulse_wellness_setup') === 'true';
  const [isSetupComplete, setIsSetupComplete] = useState(hasCompletedSetup);

  // Personalization State
  const [showSettings, setShowSettings] = useState(false);
  const [skinType, setSkinType] = useState(localStorage.getItem('fitpulse_skin') || 'combo');
  const [bodyFocus, setBodyFocus] = useState(localStorage.getItem('fitpulse_body') || 'flexibility');

  // Routine State
  const [routine, setRoutine] = useState(() => generateRoutine(skinType, bodyFocus));

  // Knowledge State
  const [currentTip, setCurrentTip] = useState("");

  // Breathing State
  const [isBreathing, setIsBreathing] = useState(false);
  const [breathePhase, setBreathePhase] = useState('Inhale'); 

  // Re-generate routine when personalization changes
  useEffect(() => {
    if (isSetupComplete) {
      localStorage.setItem('fitpulse_skin', skinType);
      localStorage.setItem('fitpulse_body', bodyFocus);
      setRoutine(generateRoutine(skinType, bodyFocus));
    }
  }, [skinType, bodyFocus, isSetupComplete]);

  // Cycle through personalized tips every 10 seconds
  useEffect(() => {
    if (!isSetupComplete) return;

    const allTips = [...GENERAL_TIPS, ...TIPS_BY_SKIN[skinType], ...TIPS_BY_BODY[bodyFocus]];
    setCurrentTip(allTips[Math.floor(Math.random() * allTips.length)]);

    const interval = setInterval(() => {
      setCurrentTip(allTips[Math.floor(Math.random() * allTips.length)]);
    }, 10000);
    return () => clearInterval(interval);
  }, [skinType, bodyFocus, isSetupComplete]);

  // Breathing Logic (4-7-8 Method)
  useEffect(() => {
    let phaseTimeout;
    if (isBreathing) {
      if (breathePhase === 'Inhale') {
        phaseTimeout = setTimeout(() => setBreathePhase('Hold'), 4000);
      } else if (breathePhase === 'Hold') {
        phaseTimeout = setTimeout(() => setBreathePhase('Exhale'), 7000);
      } else if (breathePhase === 'Exhale') {
        phaseTimeout = setTimeout(() => setBreathePhase('Inhale'), 8000);
      }
    } else {
      setBreathePhase('Inhale'); // reset
    }
    return () => clearTimeout(phaseTimeout);
  }, [isBreathing, breathePhase]);

  const toggleRoutine = (id) => {
    setRoutine(routine.map(item => item.id === id ? { ...item, completed: !item.completed } : item));
  };

  const handleCompleteSetup = () => {
    localStorage.setItem('fitpulse_wellness_setup', 'true');
    localStorage.setItem('fitpulse_skin', skinType);
    localStorage.setItem('fitpulse_body', bodyFocus);
    setIsSetupComplete(true);
  };

  const amRoutine = routine.filter(i => i.type === 'am');
  const bodyRoutine = routine.filter(i => i.type === 'body');
  const pmRoutine = routine.filter(i => i.type === 'pm');

  const orbVariants = {
    Inhale: { scale: 2.5, backgroundColor: 'rgba(56, 189, 248, 0.4)', transition: { duration: 4, ease: "linear" } },
    Hold: { scale: 2.5, backgroundColor: 'rgba(167, 139, 250, 0.5)', transition: { duration: 7, ease: "linear" } },
    Exhale: { scale: 1, backgroundColor: 'rgba(16, 185, 129, 0.4)', transition: { duration: 8, ease: "linear" } }
  };

  // --- ONBOARDING QUESTIONNAIRE VIEW ---
  if (!isSetupComplete) {
    return (
      <motion.div className="content-area" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '80vh', padding: '2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <Sparkles size={48} color="#f472b6" style={{ marginBottom: '1rem' }} />
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', background: 'linear-gradient(to right, #fbcfe8, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Self-Care Setup</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Let's build a routine perfectly tailored to your body and skin.</p>
        </div>

        <div className="card" style={{ marginBottom: '2rem', padding: '2rem', borderRadius: '24px' }}>
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', color: '#fff' }}>1. How would you describe your skin?</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {['dry', 'combo', 'oily'].map(type => (
                <button 
                  key={type} 
                  onClick={() => setSkinType(type)} 
                  style={{ 
                    padding: '16px', 
                    borderRadius: '12px', 
                    background: skinType === type ? 'rgba(244, 114, 182, 0.2)' : 'rgba(0,0,0,0.3)', 
                    border: skinType === type ? '2px solid #f472b6' : '2px solid transparent',
                    color: skinType === type ? '#f472b6' : '#fff',
                    textAlign: 'left',
                    fontWeight: 'bold',
                    textTransform: 'capitalize',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  {type} Skin
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem', color: '#fff' }}>2. What is your primary body goal?</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {['flexibility', 'recovery'].map(focus => (
                <button 
                  key={focus} 
                  onClick={() => setBodyFocus(focus)} 
                  style={{ 
                    padding: '16px', 
                    borderRadius: '12px', 
                    background: bodyFocus === focus ? 'rgba(52, 211, 153, 0.2)' : 'rgba(0,0,0,0.3)', 
                    border: bodyFocus === focus ? '2px solid #34d399' : '2px solid transparent',
                    color: bodyFocus === focus ? '#34d399' : '#fff',
                    textAlign: 'left',
                    fontWeight: 'bold',
                    textTransform: 'capitalize',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  Muscle {focus}
                </button>
              ))}
            </div>
          </div>
        </div>

        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleCompleteSetup} 
          className="btn btn-primary"
          style={{ width: '100%', padding: '16px', fontSize: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
        >
          Generate My Routine <ArrowRight size={20} />
        </motion.button>
      </motion.div>
    );
  }

  // --- MAIN WELLNESS HUB VIEW ---
  return (
    <motion.div
      className="content-area"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{ paddingBottom: '100px' }}
    >
      <header style={{ marginBottom: '1.5rem', marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, margin: 0, background: 'linear-gradient(135deg, #fbcfe8, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Wellness Hub
          </h2>
          <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Personalized for {skinType} skin & {bodyFocus}.</p>
        </div>
        <button onClick={() => setShowSettings(!showSettings)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', padding: '10px', borderRadius: '50%', color: '#fff', cursor: 'pointer' }}>
          <Settings2 size={24} />
        </button>
      </header>

      {/* PERSONALIZATION SETTINGS (Dropdown) */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{ overflow: 'hidden', marginBottom: '1.5rem' }}
          >
            <div className="card" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.1rem' }}>Adjust Your Routine</h3>
              
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Your Skin Type</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {['dry', 'combo', 'oily'].map(type => (
                    <button key={type} onClick={() => setSkinType(type)} className="btn" style={{ flex: 1, padding: '8px', background: skinType === type ? '#f472b6' : 'rgba(0,0,0,0.3)', border: 'none', color: '#fff', textTransform: 'capitalize' }}>
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Body Focus</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {['flexibility', 'recovery'].map(focus => (
                    <button key={focus} onClick={() => setBodyFocus(focus)} className="btn" style={{ flex: 1, padding: '8px', background: bodyFocus === focus ? '#34d399' : 'rgba(0,0,0,0.3)', border: 'none', color: '#fff', textTransform: 'capitalize' }}>
                      {focus}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. KNOWLEDGE INSIGHT CAROUSEL (Personalized) */}
      <div className="bento-item large" style={{ background: 'linear-gradient(135deg, rgba(30,41,59,0.8), rgba(15,23,42,0.9))', position: 'relative', overflow: 'hidden', minHeight: '120px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: '#a78bfa', fontWeight: 'bold' }}>
          <Info size={18} /> Personalized Insight
        </div>
        <AnimatePresence mode="wait">
          <motion.p
            key={currentTip}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
            style={{ margin: 0, fontSize: '1rem', lineHeight: 1.5, color: '#f8fafc', fontStyle: 'italic' }}
          >
            "{currentTip}"
          </motion.p>
        </AnimatePresence>
      </div>

      {/* 2. MINDFULNESS STUDIO (Guided Breathing) */}
      <div className="bento-item large" style={{ marginTop: '1rem', padding: '2rem 1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <h3 style={{ margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Wind color="#38bdf8" /> Mindfulness Studio
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '2rem' }}>4-7-8 Stress Relief Breathing</p>

        <div style={{ position: 'relative', width: '200px', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem' }}>
          <motion.div
            variants={orbVariants}
            animate={isBreathing ? breathePhase : 'Exhale'}
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: 'rgba(56, 189, 248, 0.4)',
              boxShadow: '0 0 30px rgba(56, 189, 248, 0.3)',
              position: 'absolute'
            }}
          />
          <div style={{ zIndex: 10, fontWeight: 'bold', fontSize: '1.2rem', color: '#fff', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
            {isBreathing ? breathePhase : 'Ready'}
          </div>
        </div>

        <button 
          onClick={() => setIsBreathing(!isBreathing)}
          className="btn"
          style={{ background: isBreathing ? '#ef4444' : '#38bdf8', color: '#fff', border: 'none', padding: '10px 24px' }}
        >
          {isBreathing ? 'Stop Session' : 'Start Breathing'}
        </button>
      </div>

      {/* 3. SKINCARE & BODY CARE ROUTINE (Personalized) */}
      <div style={{ marginTop: '1.5rem' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', paddingLeft: '0.5rem' }}>
          <Sparkles color="#f472b6" /> My Care Routine
        </h3>

        <div className="bento-grid">
          {/* AM Skin */}
          <div className="bento-item">
            <h4 style={{ margin: '0 0 1rem 0', color: '#fcd34d', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Sun size={16}/> AM Skin</h4>
            {amRoutine.map(item => (
              <label key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', cursor: 'pointer', fontSize: '0.9rem', opacity: item.completed ? 0.5 : 1, textDecoration: item.completed ? 'line-through' : 'none' }}>
                <input type="checkbox" checked={item.completed} onChange={() => toggleRoutine(item.id)} style={{ accentColor: '#fcd34d' }} />
                {item.label}
              </label>
            ))}
          </div>

          {/* Body Care */}
          <div className="bento-item">
            <h4 style={{ margin: '0 0 1rem 0', color: '#34d399', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Droplets size={16}/> Body Care</h4>
            {bodyRoutine.map(item => (
              <label key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', cursor: 'pointer', fontSize: '0.9rem', opacity: item.completed ? 0.5 : 1, textDecoration: item.completed ? 'line-through' : 'none' }}>
                <input type="checkbox" checked={item.completed} onChange={() => toggleRoutine(item.id)} style={{ accentColor: '#34d399' }} />
                {item.label}
              </label>
            ))}
          </div>

          {/* PM Skin */}
          <div className="bento-item large">
            <h4 style={{ margin: '0 0 1rem 0', color: '#a78bfa', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Moon size={16}/> PM Skin</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '0.5rem' }}>
              {pmRoutine.map(item => (
                <label key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.9rem', opacity: item.completed ? 0.5 : 1, textDecoration: item.completed ? 'line-through' : 'none', background: 'rgba(255,255,255,0.05)', padding: '0.5rem', borderRadius: '8px' }}>
                  <input type="checkbox" checked={item.completed} onChange={() => toggleRoutine(item.id)} style={{ accentColor: '#a78bfa' }} />
                  {item.label}
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. CYCLE TRACKER (Only visible to females) */}
      {userData?.gender === 'female' && (
        <div style={{ marginTop: '1.5rem' }}>
          <CycleTracker />
        </div>
      )}

    </motion.div>
  );
};

export default Wellness;
