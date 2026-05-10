import React from 'react';
import { SearchInput } from '../Input/SearchInput';
import { ModeSelector } from '../Input/ModeSelector';
import { useIdeaStore } from '../../stores/ideaStore';

export const BottomBar: React.FC = () => {
  const { tree } = useIdeaStore();
  const hasTree = tree.rootId !== null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 px-6 py-6 bg-gradient-to-t from-[#2D1B4E] via-[#2D1B4E]/95 to-transparent">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-4">
        <ModeSelector />
        
        {hasTree && (
          <div className="w-full max-w-2xl">
            <SearchInput isExpanded={true} />
          </div>
        )}
        
        <div className="text-white/40 text-sm">
          {hasTree 
            ? '选择一个词语继续发散，或输入新关键词' 
            : '输入一个关键词开始创意发散'
          }
        </div>
      </div>
    </div>
  );
};
