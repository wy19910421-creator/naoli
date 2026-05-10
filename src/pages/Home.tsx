import React, { useEffect } from 'react';
import { TopNav } from '../components/Navigation/TopNav';
import { BottomBar } from '../components/Navigation/BottomBar';
import { NodeTree } from '../components/Canvas/NodeTree';
import { SearchInput } from '../components/Input/SearchInput';
import { PromptModal } from '../components/Modals/PromptModal';
import { AuthModal } from '../components/Modals/AuthModal';
import { SolutionModal } from '../components/Modals/SolutionModal';
import { HistoryModal } from '../components/Modals/HistoryModal';
import { useIdeaStore } from '../stores/ideaStore';
import { useAuthStore } from '../stores/authStore';

export const Home: React.FC = () => {
  const { tree } = useIdeaStore();
  const { checkAuth } = useAuthStore();
  const hasTree = tree.rootId !== null;

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <div className="min-h-screen bg-[#2D1B4E] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 via-indigo-900/50 to-emerald-900/30" />
      
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-3xl" />
      </div>

      <TopNav />

      <main className="relative z-10 flex flex-col min-h-screen pt-20 pb-32">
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
      
      <PromptModal />
      <AuthModal />
      <SolutionModal />
      <HistoryModal />
    </div>
  );
};
