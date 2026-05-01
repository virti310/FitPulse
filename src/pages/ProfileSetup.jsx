import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Award, Target, Activity, Settings, Edit3, ShieldCheck, Flame, Camera, ChevronRight, LogOut, Trophy, Star, Medal } from 'lucide-react';
import Transformation from '../components/Transformation';

const ProfileSetup = ({ userData, setUserData }) => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(!userData.profileComplete);

  const [formData, setFormData] = useState({
    gender: userData.gender || 'female',
    age: userData.age || '',
    weight: userData.weight || '',
    height: userData.height || '',
    level: userData.level || 'beginner',
    goal: userData.goal || 'lose_weight',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setUserData(prev => ({
      ...prev,
      ...formData,
      profileComplete: true,
      dailyGoal: formData.goal === 'lose_weight' ? 10000 : 8000
    }));
    setIsEditing(false);
    if (!userData.profileComplete) {
      navigate('/home');
    }
  };

  if (isEditing) {
    return (
      <motion.div className="content-area" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <header style={{ marginBottom: '2rem', marginTop: '1rem', textAlign: 'center' }}>
          <h2>{userData.profileComplete ? 'Edit Profile' : 'Complete Your Profile'}</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Help us personalize your experience.</p>
        </header>

        <div className="card">
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Gender</label>
            <select name="gender" value={formData.gender} onChange={handleChange} className="input-field">
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Age</label>
            <input type="number" name="age" value={formData.age} onChange={handleChange} className="input-field" placeholder="e.g. 25" />
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Weight (kg)</label>
            <input type="number" name="weight" value={formData.weight} onChange={handleChange} className="input-field" placeholder="e.g. 70" />
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Height (cm)</label>
            <input type="number" name="height" value={formData.height} onChange={handleChange} className="input-field" placeholder="e.g. 175" />
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Fitness Level</label>
            <select name="level" value={formData.level} onChange={handleChange} className="input-field">
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Main Goal</label>
            <select name="goal" value={formData.goal} onChange={handleChange} className="input-field">
              <option value="lose_weight">Lose Weight</option>
              <option value="build_muscle">Build Muscle</option>
              <option value="stay_fit">Stay Fit</option>
            </select>
          </div>

          <button onClick={handleSave} className="btn btn-primary" style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
            Save Profile
          </button>
        </div>
      </motion.div>
    );
  }

  // Premium User Dashboard View
  return (
    <motion.div className="content-area" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ paddingBottom: '100px' }}>
      
      {/* Header Profile Info */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '2rem', marginBottom: '2rem' }}>
        <div style={{ position: 'relative' }}>
          <img src={`https://ui-avatars.com/api/?name=${userData.name}&background=3b82f6&color=fff&size=120`} alt="Avatar" style={{ borderRadius: '50%', border: '4px solid rgba(255,255,255,0.1)' }} />
          <div style={{ position: 'absolute', bottom: 0, right: 0, background: '#10b981', padding: '6px', borderRadius: '50%', border: '2px solid var(--bg-default)' }}>
            <ShieldCheck size={16} color="#fff" />
          </div>
        </div>
        <h2 style={{ marginTop: '1rem', marginBottom: '0.25rem' }}>{userData.name}</h2>
        <p style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>{userData.level.toUpperCase()} LEVEL</p>
      </div>

      <div className="bento-grid">
        
        {/* Transformation Studio */}
        <Transformation isBento={true} />

        {/* Lifetime Stats */}
        <div className="bento-item large">
          <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity color="#3b82f6" /> Lifetime Stats
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '16px', textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#3b82f6' }}>124</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Workouts</div>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '16px', textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#10b981' }}>8.2k</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Avg Steps</div>
            </div>
          </div>
        </div>

        {/* Badges / Achievements */}
        <div className="bento-item large">
          <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Award color="#f59e0b" /> Achievements
          </h3>
          <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
            <div style={{ minWidth: '80px', textAlign: 'center' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'linear-gradient(45deg, #f59e0b, #fbbf24)', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 10px rgba(245, 158, 11, 0.3)' }}>
                <Flame size={30} color="#fff" />
              </div>
              <p style={{ fontSize: '0.7rem', marginTop: '0.5rem', fontWeight: 'bold' }}>7 Day Streak</p>
            </div>
            <div style={{ minWidth: '80px', textAlign: 'center' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'linear-gradient(45deg, #3b82f6, #60a5fa)', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 10px rgba(59, 130, 246, 0.3)' }}>
                <Target size={30} color="#fff" />
              </div>
              <p style={{ fontSize: '0.7rem', marginTop: '0.5rem', fontWeight: 'bold' }}>Goal Crusher</p>
            </div>
            <div style={{ minWidth: '80px', textAlign: 'center', opacity: 0.4 }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Award size={30} color="var(--text-muted)" />
              </div>
              <p style={{ fontSize: '0.7rem', marginTop: '0.5rem' }}>Marathon</p>
            </div>
          </div>
        </div>

        {/* Settings Buttons */}
        <button onClick={() => setIsEditing(true)} className="bento-item large" style={{ cursor: 'pointer', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', border: 'none' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontWeight: 'bold' }}><Edit3 /> Edit Profile</span>
        </button>

        <button onClick={() => { localStorage.clear(); window.location.reload(); }} className="bento-item large" style={{ cursor: 'pointer', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', border: 'none', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontWeight: 'bold' }}><Settings /> Logout</span>
        </button>

      </div>
    </motion.div>
  );
};

export default ProfileSetup;
