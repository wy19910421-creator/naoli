import React from 'react';
import { 
  LayoutDashboard, 
  Palette, 
  Settings, 
  TrendingUp,
  Users,
  Lightbulb,
  Activity
} from 'lucide-react';
import { AdminLayout } from '../components/Admin/AdminLayout';
import { useNavigate } from 'react-router-dom';

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();

  const stats = [
    { 
      label: '总访问量', 
      value: '12,345', 
      change: '+12%', 
      icon: Activity,
      color: 'from-blue-500 to-blue-600'
    },
    { 
      label: '活跃用户', 
      value: '2,847', 
      change: '+8%', 
      icon: Users,
      color: 'from-emerald-500 to-emerald-600'
    },
    { 
      label: '创意项目', 
      value: '5,678', 
      change: '+15%', 
      icon: Lightbulb,
      color: 'from-amber-500 to-amber-600'
    },
    { 
      label: '增长率', 
      value: '23%', 
      change: '+5%', 
      icon: TrendingUp,
      color: 'from-purple-500 to-purple-600'
    },
  ];

  const quickActions = [
    {
      label: '背景设置',
      description: '管理网站背景样式',
      icon: Palette,
      path: '/admin',
      color: 'hover:border-amber-400',
    },
    {
      label: '网站设置',
      description: '配置网站基本信息',
      icon: Settings,
      path: '/admin/settings',
      color: 'hover:border-blue-400',
    },
  ];

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">管理员控制台</h1>
          <p className="text-gray-400">欢迎回来！这里是网站的管理概览</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-gray-800/50 backdrop-blur-xl rounded-2xl border border-gray-700 p-6 hover:border-gray-600 transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-emerald-400 text-sm font-medium">{stat.change}</span>
                </div>
                <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-white">{stat.value}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl border border-gray-700 p-6">
            <h2 className="text-xl font-semibold text-white mb-6">快捷操作</h2>
            <div className="grid grid-cols-2 gap-4">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <button
                    key={index}
                    onClick={() => navigate(action.path)}
                    className={`
                      p-6 bg-white/5 hover:bg-white/10 rounded-xl border border-gray-700 ${action.color}
                      transition-all group text-left
                    `}
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-white font-semibold mb-1">{action.label}</h3>
                    <p className="text-gray-400 text-sm">{action.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl border border-gray-700 p-6">
            <h2 className="text-xl font-semibold text-white mb-6">系统信息</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                <span className="text-gray-400">系统版本</span>
                <span className="text-white font-medium">v1.0.0</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                <span className="text-gray-400">数据库状态</span>
                <span className="text-emerald-400 font-medium">正常运行</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                <span className="text-gray-400">最后更新</span>
                <span className="text-white font-medium">2024-01-15</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-500/20 to-purple-500/20 border border-amber-500/30 rounded-2xl p-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center shadow-lg">
              <LayoutDashboard className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-1">欢迎使用脑力树管理后台</h3>
              <p className="text-gray-300">通过左侧菜单或快捷操作来管理您的网站</p>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
