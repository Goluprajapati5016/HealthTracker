import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface WeightEntry {
  date: string;
  weight: number;
}

interface ExerciseEntry {
  date: string;
  type: string;
  duration: number;
  calories?: number;
}

interface SleepEntry {
  date: string;
  hours: number;
  quality: number; // 1-5 scale
  bedtime: string;
  wakeup: string;
}

interface BloodPressureEntry {
  date: string;
  systolic: number;
  diastolic: number;
  pulse?: number;
}

interface HealthData {
  weight: WeightEntry[];
  exercise: ExerciseEntry[];
  sleep: SleepEntry[];
  bloodPressure: BloodPressureEntry[];
}

interface HealthContextType {
  healthData: HealthData;
  addWeightEntry: (entry: WeightEntry) => void;
  addExerciseEntry: (entry: ExerciseEntry) => void;
  addSleepEntry: (entry: SleepEntry) => void;
  addBloodPressureEntry: (entry: BloodPressureEntry) => void;
  deleteEntry: (type: keyof HealthData, index: number) => void;
}

const HealthContext = createContext<HealthContextType | undefined>(undefined);

const generateSampleData = (): HealthData => {
  const today = new Date();
  const sampleData: HealthData = {
    weight: [],
    exercise: [],
    sleep: [],
    bloodPressure: []
  };

  // Generate sample data for the last 14 days
  for (let i = 13; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];

    // Weight data (slight variation around 175)
    sampleData.weight.push({
      date: dateStr,
      weight: Math.round((175 + (Math.random() - 0.5) * 10) * 10) / 10
    });

    // Exercise data (random activities)
    const exercises = ['Running', 'Cycling', 'Swimming', 'Weightlifting', 'Yoga'];
    if (Math.random() > 0.3) { // 70% chance of exercise
      sampleData.exercise.push({
        date: dateStr,
        type: exercises[Math.floor(Math.random() * exercises.length)],
        duration: Math.round(20 + Math.random() * 60),
        calories: Math.round(200 + Math.random() * 400)
      });
    }

    // Sleep data
    sampleData.sleep.push({
      date: dateStr,
      hours: Math.round((6.5 + Math.random() * 2.5) * 10) / 10,
      quality: Math.ceil(Math.random() * 5),
      bedtime: '22:30',
      wakeup: '07:00'
    });

    // Blood pressure data (every few days)
    if (Math.random() > 0.6) { // 40% chance
      sampleData.bloodPressure.push({
        date: dateStr,
        systolic: Math.round(110 + Math.random() * 30),
        diastolic: Math.round(70 + Math.random() * 20),
        pulse: Math.round(60 + Math.random() * 30)
      });
    }
  }

  return sampleData;
};

export const HealthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [healthData, setHealthData] = useState<HealthData>(() => {
    const saved = localStorage.getItem('healthTracker');
    if (saved) {
      return JSON.parse(saved);
    }
    return generateSampleData();
  });

  useEffect(() => {
    localStorage.setItem('healthTracker', JSON.stringify(healthData));
  }, [healthData]);

  const addWeightEntry = (entry: WeightEntry) => {
    setHealthData(prev => ({
      ...prev,
      weight: [...prev.weight, entry].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    }));
  };

  const addExerciseEntry = (entry: ExerciseEntry) => {
    setHealthData(prev => ({
      ...prev,
      exercise: [...prev.exercise, entry].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    }));
  };

  const addSleepEntry = (entry: SleepEntry) => {
    setHealthData(prev => ({
      ...prev,
      sleep: [...prev.sleep, entry].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    }));
  };

  const addBloodPressureEntry = (entry: BloodPressureEntry) => {
    setHealthData(prev => ({
      ...prev,
      bloodPressure: [...prev.bloodPressure, entry].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    }));
  };

  const deleteEntry = (type: keyof HealthData, index: number) => {
    setHealthData(prev => ({
      ...prev,
      [type]: prev[type].filter((_, i) => i !== index)
    }));
  };

  return (
    <HealthContext.Provider value={{
      healthData,
      addWeightEntry,
      addExerciseEntry,
      addSleepEntry,
      addBloodPressureEntry,
      deleteEntry
    }}>
      {children}
    </HealthContext.Provider>
  );
};

export const useHealth = () => {
  const context = useContext(HealthContext);
  if (context === undefined) {
    throw new Error('useHealth must be used within a HealthProvider');
  }
  return context;
};