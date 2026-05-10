import React, { useState } from 'react';
import { Sparkles, RefreshCw, Puzzle, Layers, Target, Info } from 'lucide-react';
import { useIdeaStore } from '../../stores/ideaStore';
import { SpreadMode, SPREAD_MODES } from '../../types';

const MODE_DESCRIPTIONS: Record<SpreadMode, {
  title: string;
  description: string;
  example: string;
  scenarios: string[];
}> = {
  basic: {
    title: '基础关联发散',
    description: '基于输入的关键词，生成常规的关联词语。从语义、场景、属性等多个维度进行联想扩展。',
    example: '咖啡 → 拿铁、摩卡、烘焙、手冲、咖啡因',
    scenarios: [
      '日常灵感收集',
      '快速头脑风暴',
      '主题内容扩展',
      '创意思维热身'
    ]
  },
  reverse: {
    title: '逆向思维发散',
    description: '生成反义词、对立面、反常识的关联词。通过反向思考，打破常规思维定式，发现意想不到的创意方向。',
    example: '夏天 → 羽绒服、暖气、冰雕、温泉、暖炉',
    scenarios: [
      '寻找差异化创意',
      '反向思考问题',
      '发现对立体',
      '打破思维定式'
    ]
  },
  cross: {
    title: '跨界联想发散',
    description: '将关键词与其他领域（科技、艺术、自然等）强制关联。突破行业边界，创造独特的跨界融合创意。',
    example: '咖啡 + 航天 → 零重力咖啡杯、火星咖啡种植',
    scenarios: [
      '跨行业创新',
      '跨界合作灵感',
      '融合型创意',
      '突破领域限制'
    ]
  },
  level: {
    title: '层级深入发散',
    description: '纵向深入探索概念的层次结构，或横向扩展相关类别。从宏观到微观，从整体到细节，层层递进。',
    example: '咖啡 → 单品 → 阿拉比卡 → 埃塞俄比亚 → 耶加雪菲',
    scenarios: [
      '深度研究主题',
      '系统化知识梳理',
      '层层递进思考',
      '结构化思维训练'
    ]
  },
  converge: {
    title: '收敛聚焦发散',
    description: '围绕明确目标，自动筛选最相关的关键词并进行聚类。从发散走向收敛，提炼核心创意方向。',
    example: '目标：儿童节营销 → 亲子、游戏、礼物、节日氛围',
    scenarios: [
      '目标导向思考',
      '创意方案聚焦',
      '决策辅助分析',
      '精准定位创意'
    ]
  }
};

const ICON_MAP = {
  Sparkles: Sparkles,
  RefreshCw: RefreshCw,
  Puzzle: Puzzle,
  Layers: Layers,
  Target: Target,
};

export const ModeSelector: React.FC = () => {
  const { currentMode, setMode } = useIdeaStore();
  const [hoveredMode, setHoveredMode] = useState<SpreadMode | null>(null);

  return (
    <div className="relative flex items-center gap-2 p-1.5 bg-white/10 backdrop-blur-xl rounded-full border border-white/20 shadow-lg">
      {SPREAD_MODES.map((mode) => {
        const Icon = ICON_MAP[mode.icon as keyof typeof ICON_MAP];
        const isActive = currentMode === mode.id;
        const isHovered = hoveredMode === mode.id;
        const modeInfo = MODE_DESCRIPTIONS[mode.id as SpreadMode];

        return (
          <div key={mode.id} className="relative">
            <button
              onClick={() => setMode(mode.id as SpreadMode)}
              onMouseEnter={() => setHoveredMode(mode.id as SpreadMode)}
              onMouseLeave={() => setHoveredMode(null)}
              className={`
                relative px-4 py-2 rounded-full transition-all duration-300
                flex items-center gap-2
                ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }
              `}
            >
              {Icon && <Icon className="w-4 h-4" />}
              <span className="text-sm font-medium hidden sm:inline">{mode.name}</span>
              
              {isActive && (
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 opacity-50 blur-md -z-10" />
              )}
            </button>

            {isHovered && (
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-80 p-4 bg-gray-900/95 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl z-50 animate-fadeIn">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full">
                  <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-white/20" />
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-2 pb-2 border-b border-white/10">
                    {Icon && <Icon className="w-5 h-5 text-amber-400" />}
                    <h3 className="text-white font-bold text-base">{modeInfo.title}</h3>
                  </div>
                  
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {modeInfo.description}
                  </p>
                  
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                    <p className="text-xs text-gray-500 mb-1">示例</p>
                    <p className="text-amber-300 text-sm font-medium">{modeInfo.example}</p>
                  </div>
                  
                  <div>
                    <p className="text-xs text-gray-500 mb-2">适用场景</p>
                    <div className="flex flex-wrap gap-1.5">
                      {modeInfo.scenarios.map((scenario, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-white/10 rounded-lg text-xs text-gray-300"
                        >
                          {scenario}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
