import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Activity, Moon, Footprints, Flame, Play, Plus, Minus } from 'lucide-react';

import MobileFrame from '@/components/MobileFrame';
import BottomNav from '@/components/BottomNav';
import { useAuth } from '@/contexts/AuthContext';

type Medicine = {
  name: string;
  dosage: string;
  schedule: string;
};

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { userDetails } = useAuth();

  /* -------------------- STATES -------------------- */
  const [healthRate, setHealthRate] = useState(80);
  const [sleepHours, setSleepHours] = useState(7);
  const [sleepMinutes, setSleepMinutes] = useState(30);
  const [steps, setSteps] = useState(2000);
  const [calories, setCalories] = useState(80);

  const [showSleepAdjust, setShowSleepAdjust] = useState(false);
  const [showStepsAdjust, setShowStepsAdjust] = useState(false);
  const [showCaloriesAdjust, setShowCaloriesAdjust] = useState(false);

  const [motionStatus, setMotionStatus] = useState<'idle' | 'tracking' | 'no-permission'>('idle');
  const [autoTrack, setAutoTrack] = useState(() => localStorage.getItem('autoTrack') === 'true');

  const [showAlert, setShowAlert] = useState(false);

  /* -------------------- MEDICINES -------------------- */
  const [medicines, setMedicines] = useState<Medicine[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('medicines') || '[]');
    } catch {
      return [];
    }
  });

  const [medName, setMedName] = useState('');
  const [medDosage, setMedDosage] = useState('');
  const [medSchedule, setMedSchedule] = useState('');

  /* -------------------- MOTION TRACKING -------------------- */
  useEffect(() => {
    if (!autoTrack) {
      setMotionStatus('idle');
      return;
    }

    const handleMotion = () => {
      setSteps(prev => prev + 1);
      setCalories(prev => Math.round((prev + 0.04) * 100) / 100);
    };

    const startTracking = async () => {
      if (!('DeviceMotionEvent' in window)) {
        setMotionStatus('no-permission');
        return;
      }

      try {
        const DME = DeviceMotionEvent as any;
        if (typeof DME.requestPermission === 'function') {
          const permission = await DME.requestPermission();
          if (permission !== 'granted') {
            setMotionStatus('no-permission');
            return;
          }
        }

        window.addEventListener('devicemotion', handleMotion);
        setMotionStatus('tracking');
      } catch (err) {
        console.error(err);
        setMotionStatus('no-permission');
      }
    };

    startTracking();

    return () => {
      window.removeEventListener('devicemotion', handleMotion);
    };
  }, [autoTrack]);

  /* -------------------- HEALTH RATE SIMULATION -------------------- */
  useEffect(() => {
    const interval = setInterval(() => {
      const next = Math.max(60, Math.min(160, healthRate + Math.floor(Math.random() * 11) - 5));
      setHealthRate(next);
      if (next > 120) setShowAlert(true);
    }, 5000);

    return () => clearInterval(interval);
  }, [healthRate]);

  /* -------------------- HELPERS -------------------- */
  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const adjustSleep = (h: number, m: number) => {
    let total = sleepHours * 60 + sleepMinutes + h * 60 + m;
    total = Math.max(0, Math.min(12 * 60, total));
    setSleepHours(Math.floor(total / 60));
    setSleepMinutes(total % 60);
  };

  const addMedicine = () => {
    if (!medName.trim()) return;
    const next = [...medicines, { name: medName, dosage: medDosage, schedule: medSchedule }];
    setMedicines(next);
    localStorage.setItem('medicines', JSON.stringify(next));
    setMedName('');
    setMedDosage('');
    setMedSchedule('');
  };

  const removeMedicine = (i: number) => {
    const next = medicines.filter((_, idx) => idx !== i);
    setMedicines(next);
    localStorage.setItem('medicines', JSON.stringify(next));
  };

  const firstName = userDetails?.fullName?.split(' ')[0]?.toUpperCase() || 'SARA';

  /* -------------------- RENDER -------------------- */
  return (
    <MobileFrame>
      <div className="min-h-[844px] flex flex-col" style={{ backgroundColor: '#3B9B8F' }}>
        {/* Header */}
        <div className="pt-14 px-6 pb-6">
          <h1 className="text-white text-xl">{getGreeting()},</h1>
          <h2 className="text-white text-2xl font-bold">{firstName}!</h2>
        </div>

        {/* Content */}
        <div className="flex-1 bg-[#F8F6F3] rounded-t-[2rem] p-5 overflow-y-auto pb-28">
          {/* Vitals */}
          <h3 className="font-semibold mb-3">Your Vitals</h3>

          <div className="grid grid-cols-2 gap-3 mb-5">
            <div className="bg-white rounded-xl p-4 text-center">
              <Activity className="mx-auto mb-1 text-[#3B9B8F]" />
              <div className="text-xl font-bold">{healthRate}</div>
              <div className="text-xs">BPM</div>
            </div>

            <div
              className="bg-white rounded-xl p-4 text-center cursor-pointer"
              onClick={() => setShowSleepAdjust(!showSleepAdjust)}
            >
              <Moon className="mx-auto mb-1 text-[#E8847C]" />
              <div className="text-xl font-bold">
                {sleepHours}h {sleepMinutes}m
              </div>
              <div className="text-xs">Sleep</div>
            </div>
          </div>

          {showSleepAdjust && (
            <div className="bg-white p-4 rounded-xl mb-5">
              <div className="flex justify-center gap-4">
                <button onClick={() => adjustSleep(-1, 0)}><Minus /></button>
                <span>{sleepHours}h</span>
                <button onClick={() => adjustSleep(1, 0)}><Plus /></button>
              </div>
            </div>
          )}

          {/* Activity */}
          <h3 className="font-semibold mb-3">Activity</h3>

          <div className="bg-white rounded-xl p-4 mb-3 flex items-center justify-between">
            <Footprints />
            <span>{steps.toLocaleString()} steps</span>
            <button onClick={() => setShowStepsAdjust(!showStepsAdjust)}><Play /></button>
          </div>

          <div className="bg-white rounded-xl p-4 mb-5 flex items-center justify-between">
            <Flame />
            <span>{calories} kcal</span>
            <button onClick={() => setShowCaloriesAdjust(!showCaloriesAdjust)}><Play /></button>
          </div>

          {/* Medicines */}
          <h3 className="font-semibold mb-3">Medicines</h3>

          <div className="bg-white rounded-xl p-4 mb-5">
            <div className="flex gap-2 mb-3">
              <input value={medName} onChange={e => setMedName(e.target.value)} placeholder="Name" className="border p-2 rounded w-full" />
              <input value={medDosage} onChange={e => setMedDosage(e.target.value)} placeholder="Dosage" className="border p-2 rounded w-full" />
              <input value={medSchedule} onChange={e => setMedSchedule(e.target.value)} placeholder="Schedule" className="border p-2 rounded w-full" />
              <button onClick={addMedicine} className="bg-[#3B9B8F] text-white px-3 rounded">Add</button>
            </div>

            {medicines.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-1">
                <span>{m.name} ({m.dosage})</span>
                <button onClick={() => removeMedicine(i)} className="text-red-500">Remove</button>
              </div>
            ))}
          </div>
        </div>

        <BottomNav />

        {/* Alert */}
        {showAlert && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <div className="bg-white p-6 rounded-xl text-center">
              <h2 className="font-bold mb-3">Health Alert</h2>
              <p className="mb-4">High heart rate detected.</p>
              <button
                className="bg-[#3B9B8F] text-white px-4 py-2 rounded"
                onClick={() => {
                  setShowAlert(false);
                  navigate('/agentic-action');
                }}
              >
                OK
              </button>
            </div>
          </div>
        )}
      </div>
    </MobileFrame>
  );
};

export default Dashboard;
