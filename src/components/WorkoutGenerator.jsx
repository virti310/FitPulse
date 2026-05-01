import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dumbbell, Play, CheckCircle } from 'lucide-react';

const WORKOUTS = {
  bodyweight: {
    15: [
      { name: 'Jumping Jacks', time: '60s' },
      { name: 'Bodyweight Squats', time: '60s' },
      { name: 'Push-ups', time: '45s' },
      { name: 'Plank', time: '60s' },
      { name: 'Burpees', time: '45s' }
    ],
    30: [
      { name: 'High Knees', time: '60s' },
      { name: 'Squat Jumps', time: '60s' },
      { name: 'Push-ups', time: '60s' },
      { name: 'Lunges (Each Leg)', time: '60s' },
      { name: 'Mountain Climbers', time: '60s' },
      { name: 'Plank', time: '90s' },
      { name: 'Bicycle Crunches', time: '60s' }
    ]
  },
  dumbbells: {
    15: [
      { name: 'Dumbbell Goblet Squats', time: '60s' },
      { name: 'Dumbbell Rows', time: '60s' },
      { name: 'Overhead Press', time: '45s' },
      { name: 'Bicep Curls', time: '45s' }
    ],
    30: [
      { name: 'Dumbbell Thrusters', time: '60s' },
      { name: 'Renegade Rows', time: '60s' },
      { name: 'Dumbbell Lunges', time: '60s' },
      { name: 'Chest Press', time: '60s' },
      { name: 'Lateral Raises', time: '45s' },
      { name: 'Tricep Extensions', time: '45s' },
      { name: 'Weighted Plank', time: '60s' }
    ]
  }
};

const WorkoutGenerator = ({ isBento }) => {
  const [equipment, setEquipment] = useState('bodyweight');
  const [duration, setDuration] = useState('15');
  const [generatedWorkout, setGeneratedWorkout] = useState(null);
  const [activeExercise, setActiveExercise] = useState(null);

  const handleGenerate = () => {
    setGeneratedWorkout(WORKOUTS[equipment][duration]);
    setActiveExercise(null);
  };

  return (
    <div className={isBento ? "bento-item" : "card"} style={{ 
      background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(0,0,0,0.4))', 
      border: '1px solid rgba(16, 185, 129, 0.2)',
      padding: isBento ? '1.25rem' : '1.5rem'
    }}>
      <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#34d399' }}>
        <Dumbbell size={20} /> AI Workout Generator
      </h3>
      
      {!generatedWorkout ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Equipment</label>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
              <button onClick={() => setEquipment('bodyweight')} className="btn" style={{ flex: 1, padding: '8px', background: equipment === 'bodyweight' ? '#10b981' : 'rgba(0,0,0,0.3)', border: 'none', color: '#fff' }}>Bodyweight</button>
              <button onClick={() => setEquipment('dumbbells')} className="btn" style={{ flex: 1, padding: '8px', background: equipment === 'dumbbells' ? '#10b981' : 'rgba(0,0,0,0.3)', border: 'none', color: '#fff' }}>Dumbbells</button>
            </div>
          </div>
          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Time Available</label>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
              <button onClick={() => setDuration('15')} className="btn" style={{ flex: 1, padding: '8px', background: duration === '15' ? '#10b981' : 'rgba(0,0,0,0.3)', border: 'none', color: '#fff' }}>15 Min</button>
              <button onClick={() => setDuration('30')} className="btn" style={{ flex: 1, padding: '8px', background: duration === '30' ? '#10b981' : 'rgba(0,0,0,0.3)', border: 'none', color: '#fff' }}>30 Min</button>
            </div>
          </div>
          
          <button onClick={handleGenerate} className="btn" style={{ background: '#10b981', color: '#fff', border: 'none', padding: '12px', borderRadius: '12px', fontWeight: 'bold', marginTop: '0.5rem' }}>
            Generate Workout
          </button>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h4 style={{ margin: 0, color: '#fff' }}>Your {duration}m Routine</h4>
            <button onClick={() => setGeneratedWorkout(null)} style={{ background: 'none', border: 'none', color: '#10b981', cursor: 'pointer', fontSize: '0.85rem' }}>Reset</button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {generatedWorkout.map((ex, index) => (
              <div 
                key={index} 
                onClick={() => setActiveExercise(index)}
                style={{ 
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                  padding: '12px', borderRadius: '8px', cursor: 'pointer',
                  background: activeExercise === index ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255,255,255,0.05)',
                  border: activeExercise === index ? '1px solid #10b981' : '1px solid transparent'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {activeExercise === index ? <Play size={16} color="#10b981" /> : <CheckCircle size={16} color={activeExercise > index ? '#10b981' : 'var(--text-muted)'} />}
                  <span style={{ color: activeExercise === index ? '#10b981' : '#fff', fontWeight: activeExercise === index ? 'bold' : 'normal' }}>
                    {ex.name}
                  </span>
                </div>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{ex.time}</span>
              </div>
            ))}
          </div>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '1rem', textAlign: 'center' }}>Rest 15s between exercises. Repeat 3 times.</p>
        </motion.div>
      )}
    </div>
  );
};

export default WorkoutGenerator;
