import React, { useState } from 'react';
import { X, Copy, CheckCircle, Loader } from 'lucide-react';
import { useUIStore } from '../../stores/uiStore';
import { useIdeaStore } from '../../stores/ideaStore';
import { generateSolution } from '../../services/doubao';

export const SolutionModal: React.FC = () => {
  const { isSolutionModalOpen, closeSolutionModal } = useUIStore();
  const { tree } = useIdeaStore();
  const [isLoading, setIsLoading] = useState(false);
  const [solution, setSolution] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  const selectedNodes = tree.selectedIds
    .map(id => tree.nodes.get(id))
    .filter(Boolean);

  React.useEffect(() => {
    if (isSolutionModalOpen && selectedNodes.length > 0) {
      loadSolution();
    }
  }, [isSolutionModalOpen]);

  const loadSolution = async () => {
    setIsLoading(true);
    try {
      const keywords = selectedNodes.map(n => n!.word);
      const result = await generateSolution(keywords);
      setSolution(result);
    } catch (error) {
      console.error('Failed to generate solution:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!solution) return;
    
    const text = `
# ${solution.title}

## 主题
${solution.theme}

## 流程
${solution.flow.map((item: string, i: number) => `${i + 1}. ${item}`).join('\n')}

## 亮点
${solution.highlights.map((item: string) => `- ${item}`).join('\n')}

## 物料清单
${solution.materials.map((item: string) => `- ${item}`).join('\n')}
    `.trim();
    
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isSolutionModalOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-hidden bg-gradient-to-br from-purple-900/95 to-indigo-900/95 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600" />
        
        <button
          onClick={closeSolutionModal}
          className="absolute top-4 right-4 p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-all z-10"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="p-8 overflow-y-auto max-h-[90vh]">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white mb-2">
              创意方案生成
            </h2>
            <p className="text-white/60">
              基于选中的 {selectedNodes.length} 个关键词生成完整方案
            </p>
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader className="w-12 h-12 text-amber-400 animate-spin mb-4" />
              <p className="text-white/60">正在生成创意方案...</p>
            </div>
          ) : solution ? (
            <div className="space-y-6">
              <div className="p-6 bg-gradient-to-r from-amber-500/20 to-amber-600/20 rounded-2xl border border-amber-500/30">
                <h3 className="text-lg font-semibold text-white mb-2">
                  {solution.title}
                </h3>
                <p className="text-amber-300">{solution.theme}</p>
              </div>

              <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4">执行流程</h3>
                <div className="space-y-3">
                  {solution.flow.map((item: string, index: number) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                        {index + 1}
                      </div>
                      <p className="text-white/90 pt-1">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4">创意亮点</h3>
                <div className="grid grid-cols-2 gap-3">
                  {solution.highlights.map((item: string, index: number) => (
                    <div key={index} className="flex items-center gap-2 p-3 bg-white/5 rounded-xl">
                      <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                      <span className="text-white text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4">物料清单</h3>
                <div className="space-y-2">
                  {solution.materials.map((item: string, index: number) => (
                    <div key={index} className="flex items-center gap-2 text-white/80">
                      <div className="w-1.5 h-1.5 bg-amber-400 rounded-full" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={handleCopy}
                className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white font-semibold rounded-xl shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <Copy className="w-5 h-5" />
                {copied ? '已复制到剪贴板' : '复制完整方案'}
              </button>
            </div>
          ) : (
            <div className="text-center py-20 text-white/60">
              请先选择多个关键词
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
