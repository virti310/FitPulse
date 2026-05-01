import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Plus, Trash2 } from 'lucide-react';

const defaultChecklist = [
  { id: 'wake', label: 'Wake at 6', completed: false },
  { id: 'coffee', label: 'Black coffee', completed: false },
  { id: 'gym', label: 'Gym 2 hour', completed: false },
  { id: 'lunch', label: 'Lunch', completed: false },
  { id: 'protein', label: 'Protein intake', completed: false },
  { id: 'fruits', label: 'Fruits', completed: false },
  { id: 'water', label: '4 litre water', completed: false },
  { id: 'class', label: '4 hours class', completed: false },
  { id: 'guitar', label: '1-2 hours guitar practice', completed: false },
  { id: 'walk', label: '1.5 hour walk', completed: false },
  { id: 'practice', label: 'Practice 1 hour', completed: false },
  { id: 'sleep', label: '8 hour sleep', completed: false }
];

const Checklist = ({ items, onUpdate }) => {
  const [list, setList] = useState(items && items.length > 0 ? items : defaultChecklist);
  const [newTaskLabel, setNewTaskLabel] = useState('');

  useEffect(() => {
    if (!items || items.length === 0) {
      onUpdate(defaultChecklist);
    } else {
      setList(items);
    }
  }, [items]);

  const toggleItem = (id) => {
    const updated = list.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    setList(updated);
    onUpdate(updated);
  };

  const handleDelete = (id, e) => {
    e.stopPropagation(); // Prevent toggling when clicking delete
    const updated = list.filter(item => item.id !== id);
    setList(updated);
    onUpdate(updated);
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskLabel.trim()) return;

    const newTask = {
      id: Date.now().toString(),
      label: newTaskLabel.trim(),
      completed: false
    };

    const updated = [...list, newTask];
    setList(updated);
    onUpdate(updated);
    setNewTaskLabel('');
  };

  return (
    <div className="card" style={{ padding: '1.5rem 1rem' }}>
      <h3 style={{ marginBottom: '1rem', paddingLeft: '0.5rem' }}>Daily Routine</h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <AnimatePresence>
          {list.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -10, height: 0 }}
              animate={{ opacity: 1, x: 0, height: 'auto' }}
              exit={{ opacity: 0, x: -10, height: 0 }}
              transition={{ delay: i * 0.02 }}
              onClick={() => toggleItem(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
                backgroundColor: item.completed ? 'rgba(16, 185, 129, 0.1)' : 'transparent',
                transition: 'all 0.2s'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  border: item.completed ? 'none' : '2px solid var(--text-muted)',
                  backgroundColor: item.completed ? 'var(--accent-primary)' : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {item.completed && <Check size={16} color="#000" />}
                </div>
                <span style={{
                  fontSize: '1rem',
                  color: item.completed ? 'var(--text-muted)' : 'var(--text-primary)',
                  textDecoration: item.completed ? 'line-through' : 'none',
                  transition: 'all 0.2s'
                }}>
                  {item.label}
                </span>
              </div>
              
              <button 
                onClick={(e) => handleDelete(item.id, e)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  padding: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Trash2 size={18} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '0.5rem', paddingLeft: '0.5rem', paddingRight: '0.5rem' }}>
        <input
          type="text"
          value={newTaskLabel}
          onChange={(e) => setNewTaskLabel(e.target.value)}
          placeholder="Add a new custom task..."
          style={{
            flex: 1,
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            backgroundColor: 'var(--bg-dark)',
            color: 'var(--text-primary)',
            fontSize: '1rem',
            outline: 'none'
          }}
        />
        <motion.button
          type="submit"
          whileTap={{ scale: 0.95 }}
          className="btn btn-primary"
          style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)' }}
        >
          <Plus size={20} />
        </motion.button>
      </form>
    </div>
  );
};

export default Checklist;
