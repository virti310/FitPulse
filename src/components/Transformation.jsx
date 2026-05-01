import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Image as ImageIcon } from 'lucide-react';

const Transformation = ({ isBento }) => {
  const [sliderPosition, setSliderPosition] = useState(50);

  // High-quality mock images for demonstration of the before/after slider
  const beforeImage = "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"; // "Before" - standard gym photo
  const afterImage = "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"; // "After" - more defined/athletic photo

  return (
    <div 
      className={isBento ? "bento-item large" : "card"} 
      style={{ 
        background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(0,0,0,0.4))', 
        border: '1px solid rgba(139, 92, 246, 0.2)', 
        marginBottom: isBento ? '0' : '1.5rem',
        padding: isBento ? '1.25rem' : '1.5rem'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#a78bfa', margin: 0, fontSize: '1.2rem' }}>
          <Camera size={20} /> Transformation Studio
        </h3>
        <button className="btn btn-sm" style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ImageIcon size={14} /> Add Photos
        </button>
      </div>
      
      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
        Drag the slider to compare your Day 1 vs Day 30 progress.
      </p>

      {/* Image Comparison Container */}
      <div style={{ 
        position: 'relative', 
        width: '100%', 
        height: '400px', 
        borderRadius: '18px', 
        overflow: 'hidden',
        background: '#000',
        userSelect: 'none',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
      }}>
        
        {/* Background Image (After) */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, width: '100%', height: '100%',
          backgroundImage: `url(${afterImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}>
          <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(0,0,0,0.7)', padding: '6px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold', border: '1px solid rgba(255,255,255,0.1)' }}>
            Day 30
          </div>
        </div>

        {/* Foreground Image (Before) clipped by slider */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, width: '100%', height: '100%',
          backgroundImage: `url(${beforeImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`
        }}>
          <div style={{ position: 'absolute', top: '12px', left: '12px', background: 'rgba(0,0,0,0.7)', padding: '6px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold', border: '1px solid rgba(255,255,255,0.1)' }}>
            Day 1
          </div>
        </div>

        {/* Draggable Slider Line */}
        <div style={{
          position: 'absolute',
          top: 0, bottom: 0,
          left: `${sliderPosition}%`,
          width: '3px',
          background: '#fff',
          cursor: 'ew-resize',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 15px rgba(0,0,0,0.8)',
          zIndex: 20
        }}>
          {/* Thumb handle */}
          <div style={{
            width: '32px', height: '32px', borderRadius: '50%', background: '#fff', 
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 10px rgba(0,0,0,0.5)',
            border: '4px solid rgba(0,0,0,0.1)'
          }}>
            <div style={{ display: 'flex', gap: '3px' }}>
              <div style={{ width: '2px', height: '12px', background: '#333', borderRadius: '1px' }}></div>
              <div style={{ width: '2px', height: '12px', background: '#333', borderRadius: '1px' }}></div>
            </div>
          </div>
        </div>

        {/* Invisible Range Input spanning the whole container for native dragging */}
        <input 
          type="range" 
          min="0" 
          max="100" 
          value={sliderPosition}
          onChange={(e) => setSliderPosition(e.target.value)}
          style={{
            position: 'absolute',
            top: 0, left: 0, width: '100%', height: '100%',
            opacity: 0,
            cursor: 'ew-resize',
            zIndex: 30
          }}
        />
      </div>

    </div>
  );
};

export default Transformation;
