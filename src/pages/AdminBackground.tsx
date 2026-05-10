import React, { useState, useEffect } from 'react';
import { 
  Save, 
  RotateCcw, 
  Palette, 
  CheckCircle,
  AlertCircle,
  Upload,
  Image as ImageIcon
} from 'lucide-react';
import { useBackgroundStore, BackgroundType } from '../stores/backgroundStore';
import { useAdminAuthStore } from '../stores/adminAuthStore';
import { AdminLayout } from '../components/Admin/AdminLayout';

const BACKGROUND_PRESETS = [
  { name: '深空紫', colors: ['#2D1B4E', '#1A4D3E', '#4A1A6B'], type: 'gradient' as BackgroundType },
  { name: '极光蓝', colors: ['#0F2027', '#203A43', '#2C5364'], type: 'gradient' as BackgroundType },
  { name: '暗夜极光', colors: ['#000428', '#004e92'], type: 'gradient' as BackgroundType },
  { name: '晨曦橙', colors: ['#FF512F', '#DD2476'], type: 'gradient' as BackgroundType },
  { name: '森林绿', colors: ['#134E5E', '#71B280'], type: 'gradient' as BackgroundType },
];

const BACKGROUND_IMAGES = [
  { url: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1920', name: '渐变抽象' },
  { url: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=1920', name: '紫蓝渐变' },
  { url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920', name: '星空雪山' },
  { url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920', name: '自然风光' },
];

export const AdminBackground: React.FC = () => {
  const { config, setConfig, setType, reset } = useBackgroundStore();
  const { admin } = useAdminAuthStore();
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [previewType, setPreviewType] = useState<BackgroundType>('gradient');

  useEffect(() => {
    const saved = localStorage.getItem('adminBackgroundConfig');
    if (saved) {
      const parsed = JSON.parse(saved);
      setConfig(parsed);
      setPreviewType(parsed.type);
    }
  }, []);

  const handleSave = () => {
    setSaveStatus('saving');
    
    setTimeout(() => {
      localStorage.setItem('adminBackgroundConfig', JSON.stringify(config));
      setSaveStatus('saved');
      
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 500);
  };

  const handlePresetClick = (preset: typeof BACKGROUND_PRESETS[0]) => {
    setType(preset.type);
    setConfig({ gradientColors: preset.colors });
    setPreviewType(preset.type);
  };

  const handleImageSelect = (image: typeof BACKGROUND_IMAGES[0]) => {
    setType('image');
    setConfig({ imageUrl: image.url });
    setPreviewType('image');
  };

  const getPreviewStyle = () => {
    switch (previewType) {
      case 'solid':
        return { backgroundColor: config.solidColor };
      case 'gradient':
        return { backgroundImage: `linear-gradient(${config.gradientDirection}, ${config.gradientColors.join(', ')})` };
      case 'image':
        return {
          backgroundImage: `url(${config.imageUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        };
      default:
        return { backgroundColor: '#2D1B4E' };
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">背景设置</h1>
            <p className="text-gray-400">管理网站背景样式，支持多种背景类型和预设</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={reset}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              重置
            </button>
            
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
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl border border-gray-700 p-6">
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <Palette className="w-5 h-5 text-amber-400" />
              背景预览
            </h2>
            
            <div 
              className="w-full h-64 rounded-xl overflow-hidden"
              style={getPreviewStyle()}
            >
              <div className="w-full h-full flex items-center justify-center">
                <div className="px-6 py-3 bg-white/20 backdrop-blur-md rounded-full border border-white/20">
                  <span className="text-white font-medium">脑力树</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl border border-gray-700 p-6">
            <h2 className="text-xl font-semibold text-white mb-4">快速预设</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-sm text-gray-400 mb-3">渐变预设</h3>
                <div className="grid grid-cols-2 gap-3">
                  {BACKGROUND_PRESETS.map((preset, index) => (
                    <button
                      key={index}
                      onClick={() => handlePresetClick(preset)}
                      className="relative h-16 rounded-xl overflow-hidden group hover:ring-2 hover:ring-amber-400 transition-all"
                    >
                      <div 
                        className="absolute inset-0"
                        style={{ backgroundImage: `linear-gradient(to right, ${preset.colors.join(', ')})` }}
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center">
                        <span className="text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                          {preset.name}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm text-gray-400 mb-3">图片预设</h3>
                <div className="grid grid-cols-2 gap-3">
                  {BACKGROUND_IMAGES.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => handleImageSelect(image)}
                      className="relative h-20 rounded-xl overflow-hidden group hover:ring-2 hover:ring-amber-400 transition-all"
                    >
                      <img 
                        src={image.url} 
                        alt={image.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all flex items-center justify-center">
                        <span className="text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity text-sm">
                          {image.name}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl border border-gray-700 p-6">
          <h2 className="text-xl font-semibold text-white mb-6">详细设置</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm text-gray-400 mb-3">背景类型</label>
              <div className="grid grid-cols-5 gap-2">
                {[
                  { id: 'solid', name: '纯色', color: 'bg-gray-500' },
                  { id: 'gradient', name: '渐变', color: 'bg-gradient-to-r from-purple-500 to-pink-500' },
                  { id: 'image', name: '图片', color: 'bg-blue-500' },
                  { id: 'particle', name: '粒子', color: 'bg-amber-500' },
                  { id: 'wave', name: '波浪', color: 'bg-teal-500' },
                ].map((type) => (
                  <button
                    key={type.id}
                    onClick={() => {
                      setType(type.id as BackgroundType);
                      setPreviewType(type.id as BackgroundType);
                    }}
                    className={`h-12 rounded-xl transition-all ${
                      config.type === type.id
                        ? 'ring-2 ring-amber-400'
                        : 'hover:ring-2 hover:ring-gray-500'
                    }`}
                  >
                    <div className={`w-full h-full ${type.color} rounded-xl flex items-center justify-center text-white text-sm font-medium`}>
                      {type.name}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {config.type === 'solid' && (
              <div>
                <label className="block text-sm text-gray-400 mb-3">背景颜色</label>
                <div className="flex items-center gap-4">
                  <input
                    type="color"
                    value={config.solidColor}
                    onChange={(e) => setConfig({ solidColor: e.target.value })}
                    className="w-16 h-16 rounded-xl cursor-pointer border-2 border-gray-600"
                  />
                  <input
                    type="text"
                    value={config.solidColor}
                    onChange={(e) => setConfig({ solidColor: e.target.value })}
                    className="flex-1 px-4 py-2 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
              </div>
            )}

            {config.type === 'gradient' && (
              <>
                <div>
                  <label className="block text-sm text-gray-400 mb-3">渐变颜色</label>
                  <div className="flex gap-3">
                    {config.gradientColors.map((color, index) => (
                      <div key={index} className="flex-1">
                        <input
                          type="color"
                          value={color}
                          onChange={(e) => {
                            const newColors = [...config.gradientColors];
                            newColors[index] = e.target.value;
                            setConfig({ gradientColors: newColors });
                          }}
                          className="w-full h-12 rounded-xl cursor-pointer border-2 border-gray-600"
                        />
                        <p className="text-xs text-gray-500 mt-1 text-center">颜色 {index + 1}</p>
                      </div>
                    ))}
                    {config.gradientColors.length < 5 && (
                      <button
                        onClick={() => setConfig({ gradientColors: [...config.gradientColors, '#ffffff'] })}
                        className="flex-1 h-12 rounded-xl border-2 border-dashed border-gray-600 hover:border-gray-500 text-gray-400 hover:text-white transition-colors"
                      >
                        + 添加
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-3">渐变方向</label>
                  <select
                    value={config.gradientDirection}
                    onChange={(e) => setConfig({ gradientDirection: e.target.value as any })}
                    className="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                  >
                    <option value="to-r">从左到右</option>
                    <option value="to-l">从右到左</option>
                    <option value="to-t">从下到上</option>
                    <option value="to-b">从上到下</option>
                    <option value="to-tr">左下到右上</option>
                    <option value="to-br">左上到右下</option>
                    <option value="to-bl">右上到左下</option>
                    <option value="to-tl">右下到左上</option>
                  </select>
                </div>
              </>
            )}

            {config.type === 'image' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-3">图片 URL</label>
                  <div className="relative">
                    <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={config.imageUrl}
                      onChange={(e) => setConfig({ imageUrl: e.target.value })}
                      placeholder="输入图片地址..."
                      className="w-full pl-12 pr-4 py-2 bg-white/10 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">位置</label>
                    <select
                      value={config.imagePosition}
                      onChange={(e) => setConfig({ imagePosition: e.target.value as any })}
                      className="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                    >
                      <option value="center">居中</option>
                      <option value="top">顶部</option>
                      <option value="bottom">底部</option>
                      <option value="left">左侧</option>
                      <option value="right">右侧</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-400 mb-2">尺寸</label>
                    <select
                      value={config.imageSize}
                      onChange={(e) => setConfig({ imageSize: e.target.value as any })}
                      className="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                    >
                      <option value="cover">覆盖</option>
                      <option value="contain">包含</option>
                      <option value="auto">自动</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {config.type === 'particle' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">粒子数量: {config.particleCount}</label>
                  <input
                    type="range"
                    min="20"
                    max="300"
                    value={config.particleCount}
                    onChange={(e) => setConfig({ particleCount: parseInt(e.target.value) })}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">粒子速度: {config.particleSpeed}</label>
                  <input
                    type="range"
                    min="0.5"
                    max="5"
                    step="0.5"
                    value={config.particleSpeed}
                    onChange={(e) => setConfig({ particleSpeed: parseFloat(e.target.value) })}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>
              </div>
            )}

            {config.type === 'wave' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">波浪幅度: {config.waveAmplitude}</label>
                  <input
                    type="range"
                    min="20"
                    max="150"
                    value={config.waveAmplitude}
                    onChange={(e) => setConfig({ waveAmplitude: parseInt(e.target.value) })}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">波浪频率: {config.waveFrequency}</label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    step="0.5"
                    value={config.waveFrequency}
                    onChange={(e) => setConfig({ waveFrequency: parseFloat(e.target.value) })}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-gray-700 space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">透明度: {Math.round(config.opacity * 100)}%</label>
                <input
                  type="range"
                  min="0.1"
                  max="1"
                  step="0.1"
                  value={config.opacity}
                  onChange={(e) => setConfig({ opacity: parseFloat(e.target.value) })}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">模糊度: {config.blur}px</label>
                <input
                  type="range"
                  min="0"
                  max="20"
                  value={config.blur}
                  onChange={(e) => setConfig({ blur: parseInt(e.target.value) })}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-amber-300 font-medium mb-1">保存说明</h4>
              <p className="text-amber-200/80 text-sm">
                点击"保存设置"按钮后，背景配置将立即应用到前台页面。所有用户都将看到更新后的背景。
              </p>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
