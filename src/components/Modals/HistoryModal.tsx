import React, { useState, useEffect } from 'react';
import { X, Clock, Trash2, ArrowLeft, ArrowRight, GitBranch } from 'lucide-react';
import { useUIStore } from '../../stores/uiStore';
import { useIdeaStore } from '../../stores/ideaStore';

interface HistoryItem {
  id: string;
  timestamp: number;
  nodeCount: number;
  keywords: string[];
}

export const HistoryModal: React.FC = () => {
  const { isHistoryModalOpen, closeHistoryModal } = useUIStore();
  const { tree, clearTree } = useIdeaStore();
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    if (isHistoryModalOpen) {
      loadHistory();
    }
  }, [isHistoryModalOpen]);

  const loadHistory = () => {
    const saved = localStorage.getItem('brainTreeHistory');
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  };

  const handleClearHistory = () => {
    if (window.confirm('确定要清除所有历史记录吗？')) {
      localStorage.removeItem('brainTreeHistory');
      setHistory([]);
    }
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    
    if (diff < 60000) return '刚刚';
    if (diff < 3600000) return `${Math.floor(diff / 60000)} 分钟前`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)} 小时前`;
    return date.toLocaleDateString('zh-CN');
  };

  if (!isHistoryModalOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-hidden bg-gradient-to-br from-purple-900/95 to-indigo-900/95 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600" />
        
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <Clock className="w-6 h-6 text-amber-400" />
            <h2 className="text-xl font-bold text-white">历史记录</h2>
          </div>
          <div className="flex items-center gap-2">
            {history.length > 0 && (
              <button
                onClick={handleClearHistory}
                className="p-2 text-white/60 hover:text-red-400 hover:bg-red-400/10 rounded-full transition-all"
                title="清除历史"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            )}
            <button
              onClick={closeHistoryModal}
              className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-all"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto max-h-[70vh]">
          {history.length > 0 ? (
            <div className="space-y-3">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-all cursor-pointer group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <GitBranch className="w-4 h-4 text-amber-400" />
                        <span className="text-white font-medium">{item.nodeCount} 个节点</span>
                        <span className="text-white/40 text-sm">•</span>
                        <span className="text-white/60 text-sm">{formatTime(item.timestamp)}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {item.keywords.slice(0, 5).map((keyword, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-white/10 rounded-full text-white/80 text-sm"
                          >
                            {keyword}
                          </span>
                        ))}
                        {item.keywords.length > 5 && (
                          <span className="px-3 py-1 text-white/40 text-sm">
                            +{item.keywords.length - 5} 更多
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors">
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <Clock className="w-16 h-16 mx-auto mb-4 text-white/20" />
              <p className="text-white/60 mb-2">暂无历史记录</p>
              <p className="text-white/40 text-sm">开始创意发散后会自动保存</p>
            </div>
          )}
        </div>

        {tree.rootId && (
          <div className="p-6 border-t border-white/10">
            <button
              onClick={() => {
                closeHistoryModal();
              }}
              className="w-full py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all flex items-center justify-center gap-2"
            >
              返回当前画布
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
