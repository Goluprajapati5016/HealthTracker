import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginForm from './components/LoginForm';
import ProfileSetup from './components/ProfileSetup';
import Dashboard from './components/Dashboard';
import Navigation from './components/Navigation';
import WeightTracker from './components/WeightTracker';
import ExerciseTracker from './components/ExerciseTracker';
import SleepTracker from './components/SleepTracker';
import BloodPressureTracker from './components/BloodPressureTracker';
import { HealthProvider } from './context/HealthContext';

const AppContent: React.FC = () => {
  const { isAuthenticated, hasProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  if (!hasProfile) {
    return <ProfileSetup />;
  }

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'weight':
        return <WeightTracker />;
      case 'exercise':
        return <ExerciseTracker />;
      case 'sleep':
        return <SleepTracker />;
      case 'bloodpressure':
        return <BloodPressureTracker />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <HealthProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
        <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="container mx-auto px-4 py-8">
          {renderActiveComponent()}
        </main>
      </div>
    </HealthProvider>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
export default App;