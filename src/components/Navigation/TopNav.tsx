import React from 'react';
import { 
  History, 
  Download, 
  Trash2, 
  Monitor, 
  User,
  Menu,
  X
} from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import { useUIStore } from '../../stores/uiStore';
import { useIdeaStore } from '../../stores/ideaStore';

export const TopNav: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const { openAuthModal, openHistoryModal } = useUIStore();
  const { tree, clearTree } = useIdeaStore();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const handleExport = () => {
    const nodes = Array.from(tree.nodes.values());
    const keywords = nodes.map(n => n.word).join(', ');
    navigator.clipboard.writeText(keywords);
    alert('关键词已复制到剪贴板！');
  };

  const handleClear = () => {
    if (window.confirm('确定要清空画布吗？')) {
      clearTree();
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-xl rounded-full border border-white/20 shadow-lg">
            <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">脑</span>
            </div>
            <span className="text-white font-bold text-lg">脑力树</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={openHistoryModal}
            className="p-2.5 bg-white/10 backdrop-blur-xl rounded-full border border-white/20 text-white hover:bg-white/20 transition-all"
            title="历史记录"
          >
            <History className="w-5 h-5" />
          </button>

          <button
            onClick={handleExport}
            className="p-2.5 bg-white/10 backdrop-blur-xl rounded-full border border-white/20 text-white hover:bg-white/20 transition-all"
            title="导出关键词"
          >
            <Download className="w-5 h-5" />
          </button>

          <button
            onClick={handleClear}
            className="p-2.5 bg-white/10 backdrop-blur-xl rounded-full border border-white/20 text-white hover:bg-white/20 transition-all"
            title="清空画布"
          >
            <Trash2 className="w-5 h-5" />
          </button>

          <div className="w-px h-8 bg-white/20" />

          {isAuthenticated && user ? (
            <div className="flex items-center gap-3 px-4 py-2 bg-white/10 backdrop-blur-xl rounded-full border border-white/20">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <span className="text-white text-sm">{user.phone || user.email}</span>
              <button
                onClick={logout}
                className="text-white/60 hover:text-white text-sm"
              >
                退出
              </button>
            </div>
          ) : (
            <button
              onClick={() => openAuthModal('login')}
              className="px-5 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white font-medium rounded-full shadow-lg transition-all hover:scale-105 active:scale-95"
            >
              登录
            </button>
          )}
        </div>

        <button
          className="md:hidden p-2 bg-white/10 backdrop-blur-xl rounded-full border border-white/20 text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="md:hidden absolute top-20 left-4 right-4 p-4 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-xl">
          <div className="flex flex-col gap-3">
            <button
              onClick={() => { openHistoryModal(); setIsMenuOpen(false); }}
              className="flex items-center gap-3 px-4 py-3 text-white hover:bg-white/10 rounded-xl transition-colors"
            >
              <History className="w-5 h-5" />
              <span>历史记录</span>
            </button>

            <button
              onClick={() => { handleExport(); setIsMenuOpen(false); }}
              className="flex items-center gap-3 px-4 py-3 text-white hover:bg-white/10 rounded-xl transition-colors"
            >
              <Download className="w-5 h-5" />
              <span>导出关键词</span>
            </button>

            <button
              onClick={() => { handleClear(); setIsMenuOpen(false); }}
              className="flex items-center gap-3 px-4 py-3 text-white hover:bg-white/10 rounded-xl transition-colors"
            >
              <Trash2 className="w-5 h-5" />
              <span>清空画布</span>
            </button>

            <div className="border-t border-white/20 pt-3">
              {isAuthenticated && user ? (
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="text-white">{user.phone || user.email}</span>
                  <button
                    onClick={logout}
                    className="text-white/60 hover:text-white text-sm"
                  >
                    退出
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => { openAuthModal('login'); setIsMenuOpen(false); }}
                  className="w-full px-5 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-medium rounded-xl shadow-lg"
                >
                  登录
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
