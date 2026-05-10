import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Palette, 
  Settings, 
  LogOut, 
  Menu,
  X,
  ChevronLeft
} from 'lucide-react';
import { useAdminAuthStore } from '../../stores/adminAuthStore';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const { admin, logout } = useAdminAuthStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('background');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    if (!admin?.isAuthenticated) {
      navigate('/admin/login');
    }
  }, [admin, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const menuItems = [
    { id: 'background', label: '背景设置', icon: Palette, path: '/admin' },
    { id: 'settings', label: '网站设置', icon: Settings, path: '/admin/settings' },
  ];

  return (
    <div className="min-h-screen bg-gray-900 flex">
      <aside 
        className={`
          fixed lg:relative z-40 h-screen bg-gray-800 border-r border-gray-700 transition-all duration-300
          ${isSidebarOpen ? 'w-64' : 'w-20 lg:w-64'}
        `}
      >
        <div className="h-full flex flex-col">
          <div className="p-6 border-b border-gray-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-lg">脑</span>
              </div>
              {isSidebarOpen && (
                <div className="overflow-hidden">
                  <h2 className="text-white font-bold text-lg whitespace-nowrap">脑力树</h2>
                  <p className="text-gray-400 text-xs whitespace-nowrap">管理员后台</p>
                </div>
              )}
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    navigate(item.path);
                  }}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                    ${isActive 
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg' 
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                    }
                  `}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {isSidebarOpen && <span className="font-medium">{item.label}</span>}
                </button>
              );
            })}
          </nav>

          <div className="p-4 border-t border-gray-700 space-y-2">
            <button
              onClick={() => navigate('/')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:bg-gray-700 hover:text-white transition-all"
            >
              <ChevronLeft className="w-5 h-5 flex-shrink-0" />
              {isSidebarOpen && <span className="font-medium">返回前台</span>}
            </button>
            
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:bg-red-500/20 hover:text-red-400 transition-all"
            >
              <LogOut className="w-5 h-5 flex-shrink-0" />
              {isSidebarOpen && <span className="font-medium">退出登录</span>}
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden p-2 text-gray-300 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
            >
              {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-white font-medium">{admin?.username}</p>
                <p className="text-gray-400 text-xs">管理员</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>

      {!isSidebarOpen && (
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="fixed bottom-6 left-6 z-50 p-3 bg-gray-800 text-white rounded-full shadow-lg hover:bg-gray-700 transition-colors lg:hidden"
        >
          <Menu className="w-6 h-6" />
        </button>
      )}
    </div>
  );
};
