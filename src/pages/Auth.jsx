import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Activity, Mail, Lock, User as UserIcon, ArrowRight, ChevronLeft } from 'lucide-react';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup, sendPasswordResetEmail } from 'firebase/auth';

const Auth = ({ setIsLoggedIn, setUserData }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isForgot, setIsForgot] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMsg('');
    setSuccessMsg('');
  };

  const handleGoogleAuth = async () => {
    try {
      setErrorMsg('');
      setSuccessMsg('');
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      setUserData(prev => ({
        ...prev,
        name: user.displayName || 'Google User',
      }));
      
      setIsLoggedIn(true);
      navigate('/home');
      
    } catch (error) {
      console.error("Google Auth Error:", error);
      if (error.code === 'auth/invalid-api-key') {
         setErrorMsg("Firebase API Keys are missing. Please update src/firebase.js!");
      } else {
         setErrorMsg(error.message);
      }
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!formData.email) {
      setErrorMsg("Please enter your email address.");
      return;
    }

    try {
      setErrorMsg('');
      await sendPasswordResetEmail(auth, formData.email);
      setSuccessMsg("Reset link sent! Check your email.");
    } catch (error) {
      console.error("Reset Error:", error);
      setErrorMsg(error.message);
    }
  };

  const handleLocalSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    
    // Mock Local Authentication Fallback
    if (isLogin) {
      if (formData.email && formData.password) {
        setIsLoggedIn(true);
        navigate('/home');
      } else {
        setErrorMsg("Please enter email and password.");
      }
    } else {
      if (formData.name && formData.email && formData.password) {
        setUserData(prev => ({ ...prev, name: formData.name }));
        setIsLoggedIn(true);
        navigate('/tutorial'); 
      } else {
        setErrorMsg("Please fill out all fields.");
      }
    }
  };

  return (
    <motion.div
      className="content-area"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '2rem',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background Animated Glows */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ position: 'absolute', top: -100, right: -100, width: '300px', height: '300px', background: 'radial-gradient(circle, var(--accent-primary) 0%, transparent 70%)', filter: 'blur(60px)', zIndex: 0 }}
      />
      <motion.div 
        animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        style={{ position: 'absolute', bottom: -50, left: -100, width: '250px', height: '250px', background: 'radial-gradient(circle, var(--accent-secondary) 0%, transparent 70%)', filter: 'blur(60px)', zIndex: 0 }}
      />

      <div style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: '400px', margin: '0 auto' }}>
        
        {/* Logo Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <motion.div 
            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', bounce: 0.5 }}
            style={{ width: '80px', height: '80px', margin: '0 auto 1rem', borderRadius: '24px', background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
          >
            <Activity size={40} color="#fff" />
          </motion.div>
          <h1 style={{ margin: 0, fontSize: '2.5rem', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            FitPulse
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Your personal fitness universe.</p>
        </div>

        {/* Auth Form Card */}
        <motion.div className="glass-panel" style={{ padding: '2rem', borderRadius: '24px' }}>
          
          <AnimatePresence mode="wait">
            {isForgot ? (
              <motion.div
                key="forgot"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <button 
                  onClick={() => {setIsForgot(false); setErrorMsg(''); setSuccessMsg('');}}
                  style={{ background: 'none', border: 'none', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer', marginBottom: '1.5rem', fontSize: '0.9rem' }}
                >
                  <ChevronLeft size={16} /> Back to Sign In
                </button>
                <h3 style={{ marginBottom: '0.5rem', color: '#fff' }}>Reset Password</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Enter your email and we'll send you a link to reset your password.</p>
                
                <form onSubmit={handleResetPassword} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div style={{ position: 'relative' }}>
                    <Mail size={18} color="var(--text-muted)" style={{ position: 'absolute', top: '14px', left: '14px' }} />
                    <input 
                      type="email" 
                      name="email" 
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      style={{ width: '100%', padding: '12px 12px 12px 42px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', backgroundColor: 'rgba(0,0,0,0.3)', color: '#fff', outline: 'none' }}
                    />
                  </div>
                  
                  {errorMsg && <div style={{ color: '#ef4444', fontSize: '0.85rem', textAlign: 'center' }}>{errorMsg}</div>}
                  {successMsg && <div style={{ color: '#10b981', fontSize: '0.85rem', textAlign: 'center' }}>{successMsg}</div>}

                  <motion.button 
                    whileTap={{ scale: 0.95 }}
                    type="submit" 
                    className="btn btn-primary"
                    style={{ width: '100%', marginTop: '0.5rem', padding: '14px' }}
                  >
                    Send Reset Link
                  </motion.button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="auth"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <button 
                  type="button"
                  onClick={handleGoogleAuth}
                  style={{ 
                    width: '100%', 
                    padding: '12px', 
                    borderRadius: '12px', 
                    border: '1px solid rgba(255,255,255,0.2)', 
                    backgroundColor: '#fff', 
                    color: '#000', 
                    fontWeight: 'bold', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    gap: '10px', 
                    cursor: 'pointer',
                    marginBottom: '1.5rem'
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                  Sign in with Google
                </button>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>OR CONTINUE WITH EMAIL</span>
                  <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                </div>

                {/* Toggle Tabs */}
                <div style={{ display: 'flex', marginBottom: '1.5rem', position: 'relative', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  <div 
                    onClick={() => {setIsLogin(true); setErrorMsg(''); setSuccessMsg('');}}
                    style={{ flex: 1, textAlign: 'center', padding: '0.5rem', cursor: 'pointer', color: isLogin ? '#fff' : 'var(--text-muted)', fontWeight: isLogin ? 'bold' : 'normal', transition: 'color 0.3s' }}
                  >
                    Sign In
                  </div>
                  <div 
                    onClick={() => {setIsLogin(false); setErrorMsg(''); setSuccessMsg('');}}
                    style={{ flex: 1, textAlign: 'center', padding: '0.5rem', cursor: 'pointer', color: !isLogin ? '#fff' : 'var(--text-muted)', fontWeight: !isLogin ? 'bold' : 'normal', transition: 'color 0.3s' }}
                  >
                    Sign Up
                  </div>
                  <motion.div
                    animate={{ left: isLogin ? '0%' : '50%' }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    style={{ position: 'absolute', bottom: -1, width: '50%', height: '2px', backgroundColor: 'var(--accent-primary)' }}
                  />
                </div>

                <form onSubmit={handleLocalSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  
                  <AnimatePresence mode="wait">
                    {!isLogin && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{ position: 'relative' }}
                      >
                        <UserIcon size={18} color="var(--text-muted)" style={{ position: 'absolute', top: '14px', left: '14px' }} />
                        <input 
                          type="text" 
                          name="name" 
                          placeholder="Full Name"
                          value={formData.name}
                          onChange={handleChange}
                          style={{ width: '100%', padding: '12px 12px 12px 42px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', backgroundColor: 'rgba(0,0,0,0.3)', color: '#fff', outline: 'none' }}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div style={{ position: 'relative' }}>
                    <Mail size={18} color="var(--text-muted)" style={{ position: 'absolute', top: '14px', left: '14px' }} />
                    <input 
                      type="email" 
                      name="email" 
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleChange}
                      style={{ width: '100%', padding: '12px 12px 12px 42px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', backgroundColor: 'rgba(0,0,0,0.3)', color: '#fff', outline: 'none' }}
                    />
                  </div>

                  <div style={{ position: 'relative' }}>
                    <Lock size={18} color="var(--text-muted)" style={{ position: 'absolute', top: '14px', left: '14px' }} />
                    <input 
                      type="password" 
                      name="password" 
                      placeholder="Password"
                      value={formData.password}
                      onChange={handleChange}
                      style={{ width: '100%', padding: '12px 12px 12px 42px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', backgroundColor: 'rgba(0,0,0,0.3)', color: '#fff', outline: 'none' }}
                    />
                  </div>

                  {isLogin && (
                    <div style={{ textAlign: 'right', marginTop: '-0.5rem' }}>
                      <button 
                        type="button"
                        onClick={() => {setIsForgot(true); setErrorMsg(''); setSuccessMsg('');}}
                        style={{ background: 'none', border: 'none', color: 'var(--accent-primary)', fontSize: '0.8rem', cursor: 'pointer' }}
                      >
                        Forgot Password?
                      </button>
                    </div>
                  )}

                  {errorMsg && (
                    <motion.div initial={{opacity:0}} animate={{opacity:1}} style={{ color: '#ef4444', fontSize: '0.85rem', textAlign: 'center' }}>
                      {errorMsg}
                    </motion.div>
                  )}

                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit" 
                    className="btn btn-primary"
                    style={{ width: '100%', marginTop: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '14px' }}
                  >
                    {isLogin ? 'Sign In' : 'Create Account'} <ArrowRight size={18} />
                  </motion.button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

        </motion.div>
      </div>
    </motion.div>
  );
};

export default Auth;
