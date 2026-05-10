import React, { useState } from 'react';
import { Palette, Waves, ImageIcon, Sparkles, X, Settings } from 'lucide-react';
import { useBackgroundStore, BackgroundType } from '../../stores/backgroundStore';

const BACKGROUND_TYPES: { id: BackgroundType; name: string; icon: React.ReactNode }[] = [
  { id: 'solid', name: '纯色', icon: <Palette className="w-5 h-5" /> },
  { id: 'gradient', name: '渐变', icon: <Palette className="w-5 h-5" /> },
  { id: 'image', name: '图片', icon: <ImageIcon className="w-5 h-5" /> },
  { id: 'particle', name: '粒子', icon: <Sparkles className="w-5 h-5" /> },
  { id: 'wave', name: '波浪', icon: <Waves className="w-5 h-5" /> },
];

const GRADIENT_DIRECTIONS = [
  { id: 'to-r', name: '从左到右' },
  { id: 'to-l', name: '从右到左' },
  { id: 'to-t', name: '从下到上' },
  { id: 'to-b', name: '从上到下' },
  { id: 'to-tr', name: '左下到右上' },
  { id: 'to-br', name: '左上到右下' },
  { id: 'to-bl', name: '右上到左下' },
  { id: 'to-tl', name: '右下到左上' },
];

export const BackgroundSettings: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { config, setConfig, setType, reset } = useBackgroundStore();

  const handleTypeChange = (type: BackgroundType) => {
    setType(type);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-6 z-50 p-3 bg-white/10 backdrop-blur-xl rounded-full border border-white/20 text-white hover:bg-white/20 transition-all shadow-lg hover:scale-105"
        title="背景设置"
      >
        <Settings className="w-6 h-6" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-gradient-to-br from-purple-900/95 to-indigo-900/95 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600" />
            
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <Palette className="w-6 h-6 text-amber-400" />
                <h2 className="text-xl font-bold text-white">背景设置</h2>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6 overflow-y-auto max-h-[70vh]">
              <div>
                <label className="block text-sm text-white/60 mb-3">背景类型</label>
                <div className="grid grid-cols-5 gap-2">
                  {BACKGROUND_TYPES.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => handleTypeChange(type.id)}
                      className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all ${
                        config.type === type.id
                          ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg'
                          : 'bg-white/10 text-white/60 hover:bg-white/20 hover:text-white'
                      }`}
                    >
                      {type.icon}
                      <span className="text-xs">{type.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {config.type === 'solid' && (
                <div className="space-y-3">
                  <label className="block text-sm text-white/60">纯色背景</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={config.solidColor}
                      onChange={(e) => setConfig({ solidColor: e.target.value })}
                      className="w-12 h-12 rounded-xl cursor-pointer border border-white/20"
                    />
                    <input
                      type="text"
                      value={config.solidColor}
                      onChange={(e) => setConfig({ solidColor: e.target.value })}
                      className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-amber-400/50"
                    />
                  </div>
                </div>
              )}

              {config.type === 'gradient' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-white/60 mb-2">渐变颜色</label>
                    <div className="flex gap-2">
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
                            className="w-full h-10 rounded-lg cursor-pointer border border-white/20"
                          />
                        </div>
                      ))}
                      <button
                        onClick={() => {
                          if (config.gradientColors.length < 5) {
                            setConfig({ gradientColors: [...config.gradientColors, '#ffffff'] });
                          }
                        }}
                        className="px-4 bg-white/10 hover:bg-white/20 rounded-lg text-white/60 hover:text-white transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-white/60 mb-2">渐变方向</label>
                    <select
                      value={config.gradientDirection}
                      onChange={(e) => setConfig({ gradientDirection: e.target.value as any })}
                      className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-amber-400/50"
                    >
                      {GRADIENT_DIRECTIONS.map((dir) => (
                        <option key={dir.id} value={dir.id}>{dir.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {config.type === 'image' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-white/60 mb-2">图片 URL</label>
                    <input
                      type="text"
                      value={config.imageUrl}
                      onChange={(e) => setConfig({ imageUrl: e.target.value })}
                      placeholder="输入图片地址..."
                      className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-amber-400/50"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-white/60 mb-2">位置</label>
                      <select
                        value={config.imagePosition}
                        onChange={(e) => setConfig({ imagePosition: e.target.value as any })}
                        className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-amber-400/50"
                      >
                        <option value="center">居中</option>
                        <option value="top">顶部</option>
                        <option value="bottom">底部</option>
                        <option value="left">左侧</option>
                        <option value="right">右侧</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm text-white/60 mb-2">尺寸</label>
                      <select
                        value={config.imageSize}
                        onChange={(e) => setConfig({ imageSize: e.target.value as any })}
                        className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-amber-400/50"
                      >
                        <option value="cover">覆盖</option>
                        <option value="contain">包含</option>
                        <option value="auto">自动</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-white/60 mb-2">重复</label>
                    <select
                      value={config.imageRepeat}
                      onChange={(e) => setConfig({ imageRepeat: e.target.value as any })}
                      className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-amber-400/50"
                    >
                      <option value="no-repeat">不重复</option>
                      <option value="repeat">重复</option>
                      <option value="repeat-x">水平重复</option>
                      <option value="repeat-y">垂直重复</option>
                    </select>
                  </div>
                </div>
              )}

              {config.type === 'particle' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-white/60 mb-2">粒子数量: {config.particleCount}</label>
                    <input
                      type="range"
                      min="20"
                      max="300"
                      value={config.particleCount}
                      onChange={(e) => setConfig({ particleCount: parseInt(e.target.value) })}
                      className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-white/60 mb-2">粒子速度: {config.particleSpeed}</label>
                    <input
                      type="range"
                      min="0.5"
                      max="5"
                      step="0.5"
                      value={config.particleSpeed}
                      onChange={(e) => setConfig({ particleSpeed: parseFloat(e.target.value) })}
                      className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-amber-500"
                    />
                  </div>
                </div>
              )}

              {config.type === 'wave' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-white/60 mb-2">波浪幅度: {config.waveAmplitude}</label>
                    <input
                      type="range"
                      min="20"
                      max="150"
                      value={config.waveAmplitude}
                      onChange={(e) => setConfig({ waveAmplitude: parseInt(e.target.value) })}
                      className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-white/60 mb-2">波浪频率: {config.waveFrequency}</label>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      step="0.5"
                      value={config.waveFrequency}
                      onChange={(e) => setConfig({ waveFrequency: parseFloat(e.target.value) })}
                      className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-amber-500"
                    />
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-white/10 space-y-3">
                <div>
                  <label className="block text-sm text-white/60 mb-2">透明度: {Math.round(config.opacity * 100)}%</label>
                  <input
                    type="range"
                    min="0.1"
                    max="1"
                    step="0.1"
                    value={config.opacity}
                    onChange={(e) => setConfig({ opacity: parseFloat(e.target.value) })}
                    className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-sm text-white/60 mb-2">模糊度: {config.blur}px</label>
                  <input
                    type="range"
                    min="0"
                    max="20"
                    value={config.blur}
                    onChange={(e) => setConfig({ blur: parseInt(e.target.value) })}
                    className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={reset}
                  className="flex-1 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all"
                >
                  重置默认
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="flex-1 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white font-medium rounded-xl transition-all"
                >
                  确定
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
