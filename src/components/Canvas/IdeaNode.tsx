import React from 'react';
import { Sparkles } from 'lucide-react';
import { IdeaNode } from '../../types';
import { useIdeaStore } from '../../stores/ideaStore';

interface IdeaNodeProps {
  node: IdeaNode;
  onExpand: () => void;
  onSelect: () => void;
  onGeneratePrompt: () => void;
}

export const IdeaNodeComponent: React.FC<IdeaNodeProps> = ({
  node,
  onExpand,
  onSelect,
  onGeneratePrompt,
}) => {
  const { word, translation, isSelected, isLoading, children, parentId } = node;
  const isRoot = parentId === null;
  const nodeSize = isRoot ? 'w-32 h-32 text-lg' : 'w-24 h-24 text-base';
  
  const baseClasses = `
    absolute flex flex-col items-center justify-center rounded-full
    backdrop-blur-md border border-white/20 shadow-lg
    transition-all duration-300 ease-out cursor-pointer
    hover:scale-105 hover:shadow-xl hover:border-white/30
    ${nodeSize}
  `;
  
  const colorClasses = isSelected
    ? 'bg-gradient-to-br from-amber-400 to-amber-600 border-amber-300 text-white shadow-amber-500/30'
    : 'bg-gradient-to-br from-emerald-800/80 to-emerald-900/80 text-white';
  
  return (
    <div
      className={`${baseClasses} ${colorClasses}`}
      style={{
        left: `calc(50% + ${node.position.x}px)`,
        top: `calc(50% + ${node.position.y}px)`,
        transform: 'translate(-50%, -50%)',
        animation: isLoading ? 'none' : 'nodeAppear 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
      onClick={onSelect}
    >
      {isLoading ? (
        <div className="flex flex-col items-center gap-2">
          <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          <span className="text-xs text-white/60">发散中...</span>
        </div>
      ) : (
        <>
          <span className="font-medium text-center px-2 leading-tight">{word}</span>
          {translation && (
            <span className="text-xs text-white/60 mt-1">{translation}</span>
          )}
        </>
      )}
      
      {isSelected && !isLoading && (
        <div className="absolute -top-1 -right-1 w-6 h-6 bg-amber-400 rounded-full flex items-center justify-center shadow-lg">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
      )}
      
      {!isLoading && children.length > 0 && (
        <button
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-6 h-6 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white text-sm transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            onExpand();
          }}
        >
          {node.isExpanded ? '−' : '+'}
        </button>
      )}
      
      {isSelected && !isLoading && (
        <button
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-3 py-1 bg-amber-500 hover:bg-amber-600 text-white text-xs rounded-full shadow-lg transition-colors whitespace-nowrap"
          onClick={(e) => {
            e.stopPropagation();
            onGeneratePrompt();
          }}
        >
          生成提示词
        </button>
      )}
      
      {node.isSelected && (
        <div className="absolute inset-0 rounded-full animate-pulse bg-amber-400/20 pointer-events-none" />
      )}
    </div>
  );
};
