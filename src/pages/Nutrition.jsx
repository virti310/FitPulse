import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Apple, Info, Flame, Droplets, Beef } from 'lucide-react';
import FastingTracker from '../components/FastingTracker';

const allTips = [
  "Drink a glass of warm jeera (cumin) water first thing in the morning to kickstart your metabolism.",
  "Never skip breakfast! It sets the tone for your blood sugar levels for the entire day.",
  "Include a source of protein like paneer, soya, or dal in every major meal.",
  "Swap out refined wheat (maida) for complex carbs like jowar, bajra, or whole wheat (atta).",
  "Don't fear healthy fats! A moderate amount of ghee and nuts are essential for hormone balance.",
];

const Nutrition = ({ userData }) => {
  const { weight, goal, level } = userData;
  const userWeight = Number(weight) || 70; // fallback to 70kg

  // Rotating daily tip based on today's date
  const todayIndex = new Date().getDate() % allTips.length;
  const dailyTip = allTips[todayIndex];

  // Calculate Macros based on goal and weight
  const macros = useMemo(() => {
    let calories, protein, carbs, fats;
    if (goal === 'lose_weight') {
      calories = userWeight * 24 - 500; // rough deficit estimate
      protein = userWeight * 1.8; // higher protein to preserve muscle
      fats = userWeight * 0.8;
    } else if (goal === 'build_muscle') {
      calories = userWeight * 24 + 300; // surplus
      protein = userWeight * 2.2;
      fats = userWeight * 1.0;
    } else { // maintain / default
      calories = userWeight * 24;
      protein = userWeight * 1.5;
      fats = userWeight * 0.9;
    }
    carbs = (calories - (protein * 4) - (fats * 9)) / 4;

    return {
      cals: Math.round(calories),
      p: Math.round(protein),
      c: Math.round(carbs),
      f: Math.round(fats)
    };
  }, [weight, goal]);

  // Generate Personalized Diet Chart (Indian Vegetarian)
  const dietChart = useMemo(() => {
    if (goal === 'lose_weight') {
      return [
        { meal: 'Early Morning', food: 'Warm Jeera/Lemon water + 5 soaked almonds', time: '07:00 AM' },
        { meal: 'Breakfast', food: 'Moong Dal Chilla or Veg Poha with less oil', time: '08:30 AM' },
        { meal: 'Mid-Morning', food: '1 Papaya/Apple + 1 glass Buttermilk (Chaas)', time: '11:00 AM' },
        { meal: 'Lunch', food: '1 Multigrain Roti + 1 bowl Toor Dal + Sabzi (Bottle gourd/Palak) + Salad', time: '01:30 PM' },
        { meal: 'Evening Snack', food: 'Roasted Makhana (Fox nuts) or Sprouts chaat', time: '05:00 PM' },
        { meal: 'Dinner', food: 'Light Moong Dal Khichdi or Clear Veg Soup + Sautéed Veggies', time: '08:00 PM' },
      ];
    } else if (goal === 'build_muscle') {
      return [
        { meal: 'Early Morning', food: 'Soaked almonds + Walnuts + 1 Banana', time: '06:30 AM' },
        { meal: 'Breakfast', food: 'Paneer stuffed paratha (less ghee) with Curd OR Soya chunks poha', time: '08:30 AM' },
        { meal: 'Mid-Morning', food: 'Whey Protein Shake OR roasted Chana/Sattu Drink', time: '11:30 AM' },
        { meal: 'Lunch', food: '2 Rotis + Large bowl of Rajma/Chole + Paneer Sabzi + Curd', time: '02:00 PM' },
        { meal: 'Pre-Workout', food: 'Peanut butter on whole wheat bread', time: '05:00 PM' },
        { meal: 'Dinner', food: 'Soya chunk curry + Quinoa/Brown Rice + Broccoli/Cauliflower', time: '08:30 PM' },
      ];
    } else {
      return [
        { meal: 'Early Morning', food: 'Tulsi water + soaked raisins', time: '07:00 AM' },
        { meal: 'Breakfast', food: 'Idli/Dosa with Sambar OR Vegetable Dalia', time: '08:30 AM' },
        { meal: 'Lunch', food: '2 Rotis + Dal Tadka + Seasonal Sabzi + Curd', time: '01:00 PM' },
        { meal: 'Evening Snack', food: 'Roasted Chana + Green Tea', time: '04:30 PM' },
        { meal: 'Dinner', food: 'Paneer Bhurji + 1 Roti + Fresh Salad', time: '08:00 PM' },
      ];
    }
  }, [goal]);

  return (
    <motion.div
      className="content-area"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <header className="flex-between" style={{ marginBottom: '2rem', marginTop: '1rem' }}>
        <div>
          <h2>Nutrition & Diet</h2>
          <p style={{ color: 'var(--text-secondary)', margin: 0, textTransform: 'capitalize' }}>
            Personalized for: {goal.replace('_', ' ')}
          </p>
        </div>
        <Apple size={36} color="var(--accent-primary)" />
      </header>

      {/* NEW: Fasting Tracker */}
      <div style={{ marginBottom: '1.5rem' }}>
         <FastingTracker />
      </div>

      {/* Daily Tip */}
      <div className="card" style={{ marginBottom: '1.5rem', backgroundColor: 'rgba(59, 130, 246, 0.1)', border: '1px solid var(--accent-secondary)' }}>
        <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-secondary)', marginBottom: '0.5rem' }}>
          <Info size={18} /> Daily Diet Tip
        </h4>
        <p style={{ margin: 0, fontSize: '0.95rem' }}>{dailyTip}</p>
      </div>

      {/* Macro Calculator Targets */}
      <h3 style={{ marginBottom: '1rem' }}>Your Daily Targets</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
        <div className="card" style={{ padding: '1rem', textAlign: 'center' }}>
          <Flame size={24} color="var(--accent-danger)" style={{ margin: '0 auto 0.5rem' }} />
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{macros.cals}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Calories (kcal)</div>
        </div>
        <div className="card" style={{ padding: '1rem', textAlign: 'center' }}>
          <Beef size={24} color="var(--accent-primary)" style={{ margin: '0 auto 0.5rem' }} />
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{macros.p}g</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Protein</div>
        </div>
        <div className="card" style={{ padding: '1rem', textAlign: 'center' }}>
          <Apple size={24} color="var(--accent-warning)" style={{ margin: '0 auto 0.5rem' }} />
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{macros.c}g</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Carbs</div>
        </div>
        <div className="card" style={{ padding: '1rem', textAlign: 'center' }}>
          <Droplets size={24} color="#fcd34d" style={{ margin: '0 auto 0.5rem' }} />
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{macros.f}g</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Fats</div>
        </div>
      </div>

      {/* Personalized Diet Chart */}
      <div className="card">
        <h3 style={{ marginBottom: '1rem' }}>Indian Veg Diet Chart</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {dietChart.map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', borderBottom: i !== dietChart.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none', paddingBottom: i !== dietChart.length - 1 ? '1rem' : 0 }}>
              <div style={{ minWidth: '80px' }}>
                <div style={{ fontWeight: 600, color: 'var(--accent-primary)', fontSize: '0.85rem' }}>{item.meal}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.time}</div>
              </div>
              <div style={{ fontSize: '0.95rem', flex: 1 }}>
                {item.food}
              </div>
            </div>
          ))}
        </div>
      </div>

    </motion.div>
  );
};

export default Nutrition;
