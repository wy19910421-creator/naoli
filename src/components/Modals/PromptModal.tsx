import React, { useState, useEffect } from 'react';
import { X, Copy, ExternalLink, AlertCircle, Loader } from 'lucide-react';
import { useUIStore } from '../../stores/uiStore';
import { useIdeaStore } from '../../stores/ideaStore';
import { generateImagePrompt, getRelatedNews } from '../../services/doubao';

export const PromptModal: React.FC = () => {
  const { isPromptModalOpen, closePromptModal, selectedNodeId } = useUIStore();
  const { tree } = useIdeaStore();
  const [isLoading, setIsLoading] = useState(false);
  const [promptData, setPromptData] = useState<any>(null);
  const [news, setNews] = useState<any[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isPromptModalOpen && selectedNodeId) {
      loadData();
    }
  }, [isPromptModalOpen, selectedNodeId]);

  const loadData = async () => {
    if (!selectedNodeId) return;
    
    const node = tree.nodes.get(selectedNodeId);
    if (!node) return;

    setIsLoading(true);
    
    try {
      const [promptResult, newsResult] = await Promise.all([
        generateImagePrompt(node.word),
        getRelatedNews(node.word),
      ]);
      
      setPromptData(promptResult);
      setNews(newsResult);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!promptData) return;
    
    const text = `${promptData.zh}\n\n${promptData.en}\n\n${JSON.stringify(promptData.details, null, 2)}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isPromptModalOpen) return null;

  const node = selectedNodeId ? tree.nodes.get(selectedNodeId) : null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-hidden bg-gradient-to-br from-purple-900/95 to-indigo-900/95 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600" />
        
        <button
          onClick={closePromptModal}
          className="absolute top-4 right-4 p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-all z-10"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="p-8 overflow-y-auto max-h-[90vh]">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white mb-2">
              文生图提示词
            </h2>
            {node && (
              <p className="text-white/60">
                基于 "<span className="text-amber-400">{node.word}</span>" 生成的创意提示词
              </p>
            )}
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader className="w-12 h-12 text-amber-400 animate-spin mb-4" />
              <p className="text-white/60">正在生成创意提示词...</p>
            </div>
          ) : promptData ? (
            <div className="space-y-6">
              <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">提示词</h3>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-white rounded-full transition-all shadow-lg hover:scale-105"
                  >
                    <Copy className="w-4 h-4" />
                    {copied ? '已复制' : '复制提示词'}
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-white/60 mb-2">中文</div>
                    <p className="text-white leading-relaxed">{promptData.zh}</p>
                  </div>
                  
                  <div className="border-t border-white/10 pt-4">
                    <div className="text-sm text-white/60 mb-2">English</div>
                    <p className="text-white/80 leading-relaxed">{promptData.en}</p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4">详细信息</h3>
                <div className="grid grid-cols-2 gap-4">
                  {Object.entries(promptData.details).map(([key, value]) => (
                    <div key={key} className="p-3 bg-white/5 rounded-xl">
                      <div className="text-xs text-white/50 mb-1 capitalize">
                        {key === 'subject' ? '主体' : 
                         key === 'style' ? '风格' :
                         key === 'lighting' ? '光线' :
                         key === 'material' ? '材质' :
                         key === 'composition' ? '构图' :
                         key === 'color' ? '配色' :
                         key === 'environment' ? '环境' : key}
                      </div>
                      <div className="text-white font-medium">{value as string}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                <div className="flex items-start gap-2 mb-4">
                  <AlertCircle className="w-5 h-5 text-amber-400 mt-0.5" />
                  <p className="text-sm text-white/60">
                    新闻内容来自第三方平台，仅供参考
                  </p>
                </div>
                
                <h3 className="text-lg font-semibold text-white mb-4">相关新闻</h3>
                <div className="space-y-3">
                  {news.map((item, index) => (
                    <a
                      key={index}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-all group"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h4 className="text-white font-medium mb-2 group-hover:text-amber-400 transition-colors">
                            {item.title}
                          </h4>
                          <div className="flex items-center gap-4 text-sm text-white/50">
                            <span>{item.source}</span>
                            <span>•</span>
                            <span>{item.publishTime}</span>
                          </div>
                        </div>
                        <ExternalLink className="w-5 h-5 text-white/40 group-hover:text-amber-400 transition-colors flex-shrink-0" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-20 text-white/60">
              加载失败，请重试
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
