import React, { useState } from 'react';
import NeuronBackground from './components/NeuronBackground';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';
import { User } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="relative min-h-screen text-slate-200 font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Background is always rendered but might be visually muted in dashboard */}
      <NeuronBackground />
      
      {/* 
        Overlay to darken background for better contrast when logged in,
        or just standard overlay for consistency 
      */}
      <div className={`fixed inset-0 transition-opacity duration-1000 ${user ? 'bg-slate-950/80' : 'bg-transparent'}`} />

      {/* Content Layer */}
      <div className="relative z-10">
        {!user ? (
          <Login onLogin={handleLogin} />
        ) : (
          <Dashboard user={user} onLogout={handleLogout} />
        )}
      </div>
    </div>
  );
};

export default App;