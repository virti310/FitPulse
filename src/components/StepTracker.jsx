import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Footprints } from 'lucide-react';

const StepTracker = ({ steps, onUpdateSteps, isBento }) => {
  const [isTracking, setIsTracking] = useState(false);
  const [permissionGranted, setPermissionGranted] = useState(false);
  
  // Realtime steps
  const [localSteps, setLocalSteps] = useState(steps || 0);
  
  // For pedometer algorithm
  const lastAcc = useRef({ x: 0, y: 0, z: 0 });
  const threshold = 1.2; // Acceleration threshold for a step
  const lastStepTime = useRef(0);

  const handleMotion = (event) => {
    if (!event.accelerationIncludingGravity) return;
    const { x, y, z } = event.accelerationIncludingGravity;
    
    // Calculate magnitude
    const magnitude = Math.sqrt(x*x + y*y + z*z);
    
    // Simplistic step detection algorithm (detecting peaks)
    // Gravity is ~9.8. If magnitude jumps above 11 or drops, it might be a step.
    const delta = Math.abs(magnitude - 9.8);
    
    const now = Date.now();
    if (delta > threshold && now - lastStepTime.current > 300) {
      // Debounce steps (max ~3 steps per second)
      lastStepTime.current = now;
      setLocalSteps(prev => {
        const newSteps = prev + 1;
        onUpdateSteps(newSteps);
        return newSteps;
      });
    }
  };

  const requestPermission = async () => {
    if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
      try {
        const permissionState = await DeviceMotionEvent.requestPermission();
        if (permissionState === 'granted') {
          setPermissionGranted(true);
          startTracking();
        } else {
          alert('Permission to access device motion was denied.');
        }
      } catch (error) {
        console.error('Error requesting motion permission:', error);
      }
    } else {
      // Non-iOS 13+ devices don't require explicit permission
      setPermissionGranted(true);
      startTracking();
    }
  };

  const startTracking = () => {
    setIsTracking(true);
    window.addEventListener('devicemotion', handleMotion);
  };

  const stopTracking = () => {
    setIsTracking(false);
    window.removeEventListener('devicemotion', handleMotion);
  };

  useEffect(() => {
    return () => {
      stopTracking();
    };
  }, []);

  return (
    <div className={isBento ? "" : "card"} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: isBento ? '1.25rem' : '' }}>
      <div className="flex-between">
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Footprints color="var(--accent-secondary)" />
          Live Step Tracker
        </h3>
        <motion.div 
          animate={isTracking ? { scale: [1, 1.2, 1], opacity: [1, 0.5, 1] } : {}} 
          transition={{ repeat: Infinity, duration: 2 }}
          style={{
            width: '12px', height: '12px', borderRadius: '50%',
            backgroundColor: isTracking ? 'var(--accent-secondary)' : 'var(--text-muted)'
          }}
        />
      </div>

      <div style={{ textAlign: 'center', margin: '1rem 0' }}>
        <motion.div
          key={localSteps}
          initial={{ scale: 1.2, color: 'var(--accent-secondary)' }}
          animate={{ scale: 1, color: 'var(--text-primary)' }}
          transition={{ type: 'spring' }}
          style={{ fontSize: '3rem', fontWeight: 800, lineHeight: 1 }}
        >
          {localSteps}
        </motion.div>
        <div style={{ color: 'var(--text-muted)' }}>Steps Today</div>
      </div>

      {!isTracking ? (
        <button className="btn btn-wide" style={{ backgroundColor: 'var(--accent-secondary)', color: '#fff' }} onClick={requestPermission}>
          Start Tracking
        </button>
      ) : (
        <button className="btn btn-outline btn-wide" style={{ borderColor: 'var(--accent-secondary)', color: 'var(--accent-secondary)' }} onClick={stopTracking}>
          Pause Tracking
        </button>
      )}
    </div>
  );
};

export default StepTracker;
