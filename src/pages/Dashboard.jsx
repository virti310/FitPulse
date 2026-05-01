import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import AnimatedProgressRing from '../components/AnimatedProgressRing';
import Checklist from '../components/Checklist';
import StepTracker from '../components/StepTracker';
import HeartRateTracker from '../components/HeartRateTracker';
import WaterTracker from '../components/WaterTracker';
import FoodAnalyzer from '../components/FoodAnalyzer';
import WorkoutGenerator from '../components/WorkoutGenerator';
import { Flame, Battery, ArrowRight } from 'lucide-react';

const Dashboard = ({ userData, setUserData }) => {
  const navigate = useNavigate();
  const today = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });

  const updateChecklist = (newChecklist) => {
    setUserData(prev => ({ ...prev, checklist: newChecklist }));
  };

  const updateSteps = (newSteps) => {
    setUserData(prev => ({ ...prev, steps: newSteps }));
  };

  const updateWater = (newWater) => {
    setUserData(prev => ({ ...prev, waterGlasses: newWater }));
  };

  const totalTasks = userData.checklist?.length || 12;
  const completedTasks = userData.checklist?.filter(item => item.completed).length || 0;

  return (
    <motion.div
      className="content-area"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      style={{ paddingBottom: '120px' }}
    >
      <header style={{ marginBottom: '1.5rem', marginTop: '1rem' }}>
        <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 600 }}>{today.toUpperCase()}</span>
        <h1 style={{ marginTop: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '2rem' }}>
          Hi, {userData.name}
          {userData.streak > 0 && (
            <motion.span 
              initial={{ scale: 0 }} animate={{ scale: 1 }}
              style={{ display: 'flex', alignItems: 'center', color: '#f97316', fontSize: '1.2rem', backgroundColor: 'rgba(249, 115, 22, 0.15)', padding: '4px 10px', borderRadius: '16px' }}
            >
              <Flame size={18} fill="#f97316" style={{ marginRight: '4px' }} /> {userData.streak}
            </motion.span>
          )}
        </h1>
      </header>

      {/* Bento Box Grid */}
      <div className="bento-grid">
        
        {/* Ring Widget (Small) */}
        <div className="bento-item" style={{ alignItems: 'center', justifyContent: 'center' }}>
          <h3 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem', width: '100%', textAlign: 'left' }}>Daily Routine</h3>
          <AnimatedProgressRing progress={completedTasks} goal={totalTasks} radius={60} stroke={12} unit="tasks" />
        </div>

        {/* Heart Rate Widget (Small) */}
        <div className="bento-item" style={{ overflow: 'hidden', padding: 0 }}>
           <HeartRateTracker isBento={true} />
        </div>

        {/* Recovery Link Widget (Large) */}
        <motion.div 
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/recovery')}
          className="bento-item large" 
          style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(16, 185, 129, 0.05))', cursor: 'pointer', display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '14px', backgroundColor: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Battery size={24} color="#fff" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Sleep & Recovery</h3>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Check Readiness Score</p>
            </div>
          </div>
          <ArrowRight color="var(--text-muted)" />
        </motion.div>

        {/* Steps Widget (Large) */}
        <div className="bento-item large" style={{ padding: 0 }}>
          <StepTracker steps={userData.steps || 0} onUpdateSteps={updateSteps} isBento={true} />
        </div>

        {/* Water Tracker (Large) */}
        <div className="bento-item large" style={{ padding: 0, overflow: 'hidden' }}>
          <WaterTracker waterGlasses={userData.waterGlasses} onUpdate={updateWater} isBento={true} />
        </div>

        {/* Checklist (Large) */}
        <div className="bento-item large" style={{ marginTop: '1rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>Action Items</h3>
          <Checklist items={userData.checklist} onUpdate={updateChecklist} />
        </div>

        {/* AI Food Analyzer */}
        <div className="bento-item large" style={{ padding: 0, border: 'none', background: 'none' }}>
          <FoodAnalyzer isBento={true} />
        </div>

        {/* AI Workout Generator */}
        <div className="bento-item large" style={{ padding: 0, border: 'none', background: 'none' }}>
          <WorkoutGenerator isBento={true} />
        </div>

      </div>
    </motion.div>
  );
};

export default Dashboard;
