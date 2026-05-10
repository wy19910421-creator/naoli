import React, { useState, useEffect } from 'react';
import { 
  Save, 
  Globe, 
  Mail, 
  Phone, 
  Info,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { AdminLayout } from '../components/Admin/AdminLayout';

interface SiteConfig {
  siteName: string;
  siteDescription: string;
  contactEmail: string;
  contactPhone: string;
  icpNumber: string;
  copyrightText: string;
}

export const AdminSettings: React.FC = () => {
  const [config, setConfig] = useState<SiteConfig>({
    siteName: '脑力树',
    siteDescription: 'AI驱动的创意发散协作工具',
    contactEmail: 'contact@braintree.com',
    contactPhone: '400-123-4567',
    icpNumber: '京ICP备XXXXXXXX号',
    copyrightText: '© 2024 脑力树 All Rights Reserved',
  });
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  useEffect(() => {
    const saved = localStorage.getItem('siteConfig');
    if (saved) {
      setConfig(JSON.parse(saved));
    }
  }, []);

  const handleSave = () => {
    setSaveStatus('saving');
    
    setTimeout(() => {
      localStorage.setItem('siteConfig', JSON.stringify(config));
      setSaveStatus('saved');
      
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 500);
  };

  const handleChange = (field: keyof SiteConfig, value: string) => {
    setConfig({ ...config, [field]: value });
  };

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">网站设置</h1>
            <p className="text-gray-400">管理网站基本信息和联系方式</p>
          </div>
          
          <button
            onClick={handleSave}
            disabled={saveStatus === 'saving'}
            className="px-6 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:from-gray-600 disabled:to-gray-700 text-white font-medium rounded-xl shadow-lg transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {saveStatus === 'saving' ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                保存中...
              </>
            ) : saveStatus === 'saved' ? (
              <>
                <CheckCircle className="w-4 h-4" />
                已保存
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                保存设置
              </>
            )}
          </button>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl border border-gray-700 p-6">
          <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
            <Globe className="w-5 h-5 text-amber-400" />
            基本信息
          </h2>
          
          <div className="space-y-5">
            <div>
              <label className="block text-sm text-gray-400 mb-2">网站名称</label>
              <input
                type="text"
                value={config.siteName}
                onChange={(e) => handleChange('siteName', e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">网站描述</label>
              <textarea
                value={config.siteDescription}
                onChange={(e) => handleChange('siteDescription', e.target.value)}
                rows={3}
                className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all resize-none"
              />
            </div>
          </div>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl border border-gray-700 p-6">
          <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
            <Mail className="w-5 h-5 text-amber-400" />
            联系方式
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm text-gray-400 mb-2">联系邮箱</label>
              <input
                type="email"
                value={config.contactEmail}
                onChange={(e) => handleChange('contactEmail', e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">联系电话</label>
              <input
                type="tel"
                value={config.contactPhone}
                onChange={(e) => handleChange('contactPhone', e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
              />
            </div>
          </div>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl border border-gray-700 p-6">
          <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
            <Info className="w-5 h-5 text-amber-400" />
            备案信息
          </h2>
          
          <div className="space-y-5">
            <div>
              <label className="block text-sm text-gray-400 mb-2">ICP备案号</label>
              <input
                type="text"
                value={config.icpNumber}
                onChange={(e) => handleChange('icpNumber', e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">版权信息</label>
              <input
                type="text"
                value={config.copyrightText}
                onChange={(e) => handleChange('copyrightText', e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
              />
            </div>
          </div>
        </div>

        <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-amber-300 font-medium mb-1">设置说明</h4>
              <p className="text-amber-200/80 text-sm">
                网站设置修改后会自动保存，部分设置可能需要刷新页面才能生效。
              </p>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
