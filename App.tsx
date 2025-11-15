
import React, { useState } from 'react';
import { ThemeProvider } from './hooks/useTheme';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Header } from './components/Header';
import { Tool } from './types';
import { LockScreen } from './components/ui/LockScreen';
import { isUnlocked } from './services/usageService';


// FIX: Changed component to a standard arrow function typed with React.FC for better type safety and consistency. The previous change to a function declaration did not resolve the issue.
const App: React.FC = () => {
  const [activeTool, setActiveTool] = useState<Tool>(Tool.VIEW_ALL);
  const [showLockScreen, setShowLockScreen] = useState(false);
  
  // We use a state for re-rendering upon unlock, but the source of truth is the service.
  const [unlocked, setUnlocked] = useState(isUnlocked());

  const handleUnlock = () => {
      setUnlocked(true);
      setShowLockScreen(false);
  };

  return (
    <ThemeProvider>
      <div className="flex h-screen bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark">
        <Sidebar activeTool={activeTool} setActiveTool={setActiveTool} />
        <main className="flex flex-col flex-1 w-full h-full">
          <Header activeTool={activeTool} onGoHome={() => setActiveTool(Tool.VIEW_ALL)} />
          <Dashboard 
            activeTool={activeTool} 
            onSelectTool={setActiveTool} 
            onRequireUnlock={() => setShowLockScreen(true)} 
          />
        </main>
        {showLockScreen && <LockScreen onUnlock={handleUnlock} />}
      </div>
    </ThemeProvider>
  );
};

export default App;