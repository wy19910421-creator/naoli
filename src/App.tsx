import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { TopNav } from './components/Navigation/TopNav';
import { BottomBar } from './components/Navigation/BottomBar';
import { NodeTree } from './components/Canvas/NodeTree';
import { SearchInput } from './components/Input/SearchInput';
import { PromptModal } from './components/Modals/PromptModal';
import { AuthModal } from './components/Modals/AuthModal';
import { SolutionModal } from './components/Modals/SolutionModal';
import { HistoryModal } from './components/Modals/HistoryModal';
import { DynamicBackground } from './components/Background/DynamicBackground';
import { BackgroundSettings } from './components/Background/BackgroundSettings';
import { AdminLogin } from './pages/AdminLogin';
import { AdminBackground } from './pages/AdminBackground';
import { AdminSettings } from './pages/AdminSettings';
import { AdminDashboard } from './pages/AdminDashboard';
import { useIdeaStore } from './stores/ideaStore';
import { useAuthStore } from './stores/authStore';
import { useAdminAuthStore } from './stores/adminAuthStore';
import { useBackgroundStore } from './stores/backgroundStore';

function App() {
  const { tree } = useIdeaStore();
  const { checkAuth } = useAuthStore();
  const { checkAuth: checkAdminAuth, admin } = useAdminAuthStore();
  const { setConfig: setBackgroundConfig } = useBackgroundStore();
  
  const hasTree = tree.rootId !== null;

  useEffect(() => {
    checkAuth();
    checkAdminAuth();
    
    const savedBackground = localStorage.getItem('adminBackgroundConfig');
    if (savedBackground) {
      setBackgroundConfig(JSON.parse(savedBackground));
    }
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={admin?.isAuthenticated ? <AdminBackground /> : <Navigate to="/admin/login" />} />
        <Route path="/admin/settings" element={admin?.isAuthenticated ? <AdminSettings /> : <Navigate to="/admin/login" />} />
        <Route path="/admin/dashboard" element={admin?.isAuthenticated ? <AdminDashboard /> : <Navigate to="/admin/login" />} />
        
        <Route path="/" element={
          <div className="min-h-screen relative overflow-hidden">
            <DynamicBackground />
            <TopNav />
            <main className="relative z-20 flex flex-col min-h-screen pt-20 pb-32">
              {!hasTree ? (
                <div className="flex-1 flex items-center justify-center px-6">
                  <SearchInput />
                </div>
              ) : (
                <>
                  <div className="flex-1 relative overflow-hidden">
                    <NodeTree />
                  </div>
                </>
              )}
            </main>
            <BottomBar />
            <BackgroundSettings />
            <PromptModal />
            <AuthModal />
            <SolutionModal />
            <HistoryModal />
          </div>
        } />
      </Routes>
    </Router>
  );
}

export default App;
