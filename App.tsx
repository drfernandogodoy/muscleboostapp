import React, { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Tracker from './components/Tracker';
import MealPlanner from './components/MealPlanner';
import AIConsultant from './components/AIConsultant';
import Profile from './components/Profile';
import DoctorConsultation from './components/DoctorConsultation';
import Workouts from './components/Workouts';
import type { UserProfile, WeightEntry } from './types';
import { View } from './types';
import useLocalStorage from './hooks/useLocalStorage';
import { DEFAULT_USER_PROFILE, DEFAULT_WEIGHT_ENTRIES } from './constants';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>(View.DASHBOARD);
  const [profile, setProfile] = useLocalStorage<UserProfile>('userProfile', DEFAULT_USER_PROFILE);
  const [weightEntries, setWeightEntries] = useLocalStorage<WeightEntry[]>('weightEntries', DEFAULT_WEIGHT_ENTRIES);

  const addWeightEntry = (entry: Omit<WeightEntry, 'id'>) => {
    setWeightEntries(prev => [...prev, { ...entry, id: Date.now() }]);
  };

  const isProfileComplete = useMemo(() => {
    return profile.age > 0 && profile.height > 0 && profile.initialWeight > 0 && profile.goalWeight > 0;
  }, [profile]);

  const renderContent = () => {
    if (!isProfileComplete && activeView !== View.PROFILE) {
      return <Profile profile={profile} setProfile={setProfile} setActiveView={setActiveView} isInitialSetup={true} />;
    }
    
    switch (activeView) {
      case View.DASHBOARD:
        return <Dashboard profile={profile} weightEntries={weightEntries} />;
      case View.TRACKER:
        return <Tracker weightEntries={weightEntries} addWeightEntry={addWeightEntry} />;
      case View.MEAL_PLANNER:
        return <MealPlanner profile={profile} />;
      case View.AI_CONSULTANT:
        return <AIConsultant />;
      case View.BOOK_CONSULTATION:
        return <DoctorConsultation />;
      case View.WORKOUTS:
        return <Workouts />;
      case View.PROFILE:
        return <Profile profile={profile} setProfile={setProfile} setActiveView={setActiveView} isInitialSetup={false} />;
      default:
        return <Dashboard profile={profile} weightEntries={weightEntries} />;
    }
  };

  return (
    <div className="flex h-screen bg-brand-background font-sans text-brand-text-primary">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;