import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Activity, Bluetooth } from 'lucide-react';

const HeartRateTracker = ({ isBento }) => {
  const [bpm, setBpm] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const [isBluetoothConnected, setIsBluetoothConnected] = useState(false);

  // Web Bluetooth API attempt (mocked fail-safe for browsers without support)
  const connectBluetooth = async () => {
    try {
      if (!navigator.bluetooth) {
        alert("Web Bluetooth API is not supported in this browser. Please use Chrome on Android/Desktop.");
        return;
      }

      // Request a generic Bluetooth device (Heart Rate profile)
      const device = await navigator.bluetooth.requestDevice({
        filters: [{ services: ['heart_rate'] }]
      });

      const server = await device.gatt.connect();
      const service = await server.getPrimaryService('heart_rate');
      const characteristic = await service.getCharacteristic('heart_rate_measurement');
      
      await characteristic.startNotifications();
      setIsBluetoothConnected(true);
      setIsSimulating(false);

      characteristic.addEventListener('characteristicvaluechanged', (e) => {
        const value = e.target.value;
        const currentBpm = value.getUint8(1);
        setBpm(currentBpm);
      });

    } catch (error) {
      console.error("Bluetooth Connection Error:", error);
      alert("Bluetooth connection failed or cancelled. Using Simulator instead.");
    }
  };

  // Simulator Fallback
  useEffect(() => {
    let interval;
    if (isSimulating && !isBluetoothConnected) {
      interval = setInterval(() => {
        setBpm(Math.floor(Math.random() * (120 - 70 + 1) + 70));
      }, 2000);
    } else if (!isSimulating && !isBluetoothConnected) {
      setBpm(0);
    }
    return () => clearInterval(interval);
  }, [isSimulating, isBluetoothConnected]);

  return (
    <div className={isBento ? "" : "card"} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: isBento ? '1.25rem' : '' }}>
      <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Activity color="#ef4444" /> Heart Rate
        </h3>
        {isBluetoothConnected ? (
          <span style={{ fontSize: '0.75rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px' }}><Bluetooth size={12} /> Connected</span>
        ) : (
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{isSimulating ? 'Simulating' : 'Idle'}</span>
        )}
      </div>
      
      <div style={{ position: 'relative', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {bpm > 0 && (
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 60 / bpm, ease: "easeInOut" }}
            style={{
              position: 'absolute',
              width: '80px', height: '80px',
              backgroundColor: 'rgba(239, 68, 68, 0.2)',
              borderRadius: '50%',
              zIndex: 0
            }}
          />
        )}
        <Heart 
          size={48} 
          color="#ef4444" 
          fill={bpm > 0 ? "#ef4444" : "none"} 
          style={{ zIndex: 1 }}
        />
        <div style={{ position: 'absolute', bottom: -20, fontWeight: 'bold', fontSize: '1.5rem' }}>
          {bpm > 0 ? `${bpm} BPM` : '--'}
        </div>
      </div>

      <div style={{ 
        display: 'flex', 
        flexDirection: isBento ? 'column' : 'row',
        gap: '0.5rem', 
        marginTop: '2rem', 
        width: '100%' 
      }}>
        <button 
          onClick={connectBluetooth}
          className={`btn btn-wide ${isBento ? 'btn-sm' : ''}`}
          style={{ 
            backgroundColor: '#3b82f6', 
            color: '#fff', 
            border: 'none', 
          }}
        >
          <Bluetooth size={isBento ? 14 : 16} /> {isBento ? 'Pair' : 'Pair Device'}
        </button>
        <button 
          onClick={() => { setIsSimulating(!isSimulating); setIsBluetoothConnected(false); }}
          className={`btn btn-wide ${isBento ? 'btn-sm' : ''}`}
          style={{ 
            backgroundColor: isSimulating ? 'var(--bg-elevated)' : 'rgba(239, 68, 68, 0.1)', 
            color: isSimulating ? 'var(--text-primary)' : '#ef4444', 
            border: 'none',
          }}
        >
          {isSimulating ? 'Stop' : 'Simulate'}
        </button>
      </div>
    </div>
  );
};

export default HeartRateTracker;
