import React from 'react';
import { motion } from 'framer-motion';
import { Home, Apple, User, Sparkles, Users } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const navItems = [
  { id: 'home', path: '/home', icon: Home, label: 'Home' },
  { id: 'nutrition', path: '/nutrition', icon: Apple, label: 'Diet' },
  { id: 'wellness', path: '/wellness', icon: Sparkles, label: 'Wellness' },
  { id: 'community', path: '/community', icon: Users, label: 'Social' },
  { id: 'profile', path: '/profile', icon: User, label: 'Profile' },
];

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Hide nav on splash, tutorial, and auth
  if (location.pathname === '/' || location.pathname === '/tutorial' || location.pathname === '/auth') {
    return null;
  }

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: '70px',
        backgroundColor: 'rgba(15, 23, 42, 0.85)',
        backdropFilter: 'blur(10px)',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        zIndex: 100,
        paddingBottom: 'env(safe-area-inset-bottom)'
      }}
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;

        return (
          <motion.div
            key={item.id}
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate(item.path)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              cursor: 'pointer',
              color: isActive ? 'var(--accent-primary)' : 'var(--text-muted)',
              width: '20%'
            }}
          >
            <div style={{ position: 'relative' }}>
              <Icon size={24} color={isActive ? 'var(--accent-primary)' : 'var(--text-muted)'} />
              {isActive && (
                <motion.div
                  layoutId="bottom-nav-indicator"
                  style={{
                    position: 'absolute',
                    top: '-6px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '4px',
                    height: '4px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--accent-primary)'
                  }}
                />
              )}
            </div>
            <span style={{ fontSize: '0.65rem', fontWeight: isActive ? 600 : 400 }}>{item.label}</span>
          </motion.div>
        );
      })}
    </motion.div>
  );
};

export default BottomNav;
