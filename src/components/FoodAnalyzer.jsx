import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Flame, Droplets, Beef, CheckCircle, XCircle } from 'lucide-react';

const MOCK_DB = {
  samosa: { good: false, cals: 260, p: 3, c: 24, f: 17, tip: "High in refined carbs and trans fats. Best eaten rarely." },
  apple: { good: true, cals: 95, p: 0.5, c: 25, f: 0.3, tip: "Great source of fiber and vitamin C!" },
  chicken: { good: true, cals: 165, p: 31, c: 0, f: 3.6, tip: "Excellent lean protein source for muscle building." },
  pizza: { good: false, cals: 285, p: 12, c: 36, f: 10, tip: "High in calories and sodium. Moderation is key." },
  egg: { good: true, cals: 78, p: 6, c: 0.6, f: 5, tip: "A perfect protein source with essential vitamins." },
  salad: { good: true, cals: 100, p: 2, c: 10, f: 5, tip: "Packed with micronutrients! Watch the dressing." },
  burger: { good: false, cals: 354, p: 20, c: 29, f: 17, tip: "High in saturated fat. Try making a lean turkey burger instead!" }
};

const FoodAnalyzer = ({ isBento }) => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setResult(null);

    setTimeout(() => {
      const searchKey = query.toLowerCase().trim();
      
      // Look up in DB, or generate a random mock if not found
      if (MOCK_DB[searchKey]) {
        setResult({ name: query, ...MOCK_DB[searchKey] });
      } else {
        // Mock a random response for unknown foods
        const isGood = Math.random() > 0.5;
        setResult({
          name: query,
          good: isGood,
          cals: Math.floor(Math.random() * 400) + 50,
          p: Math.floor(Math.random() * 30),
          c: Math.floor(Math.random() * 50),
          f: Math.floor(Math.random() * 20),
          tip: isGood ? "Looks like a solid choice for your diet!" : "Consume in moderation."
        });
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className={isBento ? "bento-item" : "card"} style={{ 
      background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(0,0,0,0.4))', 
      border: '1px solid rgba(59, 130, 246, 0.2)',
      padding: isBento ? '1.25rem' : '1.5rem'
    }}>
      <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#60a5fa' }}>
        <Search size={20} /> AI Food Analyzer
      </h3>
      
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <input 
          type="text" 
          placeholder="e.g. Samosa, Apple, Chicken..." 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ flex: 1, padding: '12px 16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.3)', color: '#fff', outline: 'none' }}
        />
        <button type="submit" className="btn" style={{ background: '#3b82f6', color: '#fff', border: 'none', padding: '0 16px', borderRadius: '12px', fontWeight: 'bold' }}>
          Analyze
        </button>
      </form>

      <AnimatePresence>
        {loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ textAlign: 'center', padding: '1rem', color: 'var(--text-muted)' }}>
            Scanning food database...
          </motion.div>
        )}

        {result && !loading && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '1rem' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h4 style={{ margin: 0, fontSize: '1.2rem', textTransform: 'capitalize' }}>{result.name}</h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', color: result.good ? '#10b981' : '#ef4444' }}>
                {result.good ? <CheckCircle size={18} /> : <XCircle size={18} />}
                {result.good ? 'Healthy Choice' : 'Limit Intake'}
              </div>
            </div>

            <p style={{ margin: '0 0 1rem 0', fontSize: '0.9rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
              "{result.tip}"
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
              <div style={{ textAlign: 'center', background: 'rgba(0,0,0,0.2)', padding: '0.5rem', borderRadius: '8px' }}>
                <Flame size={16} color="#ef4444" style={{ margin: '0 auto 4px' }} />
                <div style={{ fontWeight: 'bold' }}>{result.cals}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>kcal</div>
              </div>
              <div style={{ textAlign: 'center', background: 'rgba(0,0,0,0.2)', padding: '0.5rem', borderRadius: '8px' }}>
                <Beef size={16} color="#3b82f6" style={{ margin: '0 auto 4px' }} />
                <div style={{ fontWeight: 'bold' }}>{result.p}g</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Protein</div>
              </div>
              <div style={{ textAlign: 'center', background: 'rgba(0,0,0,0.2)', padding: '0.5rem', borderRadius: '8px' }}>
                <Droplets size={16} color="#fbbf24" style={{ margin: '0 auto 4px' }} />
                <div style={{ fontWeight: 'bold' }}>{result.f}g</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Fats</div>
              </div>
              <div style={{ textAlign: 'center', background: 'rgba(0,0,0,0.2)', padding: '0.5rem', borderRadius: '8px' }}>
                <div style={{ fontWeight: 'bold', marginTop: '16px' }}>{result.c}g</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Carbs</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default FoodAnalyzer;
