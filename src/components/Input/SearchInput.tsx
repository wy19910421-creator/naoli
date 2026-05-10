import React, { useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useIdeaStore } from '../../stores/ideaStore';
import { generateRelatedWords } from '../../services/doubao';

interface SearchInputProps {
  isExpanded?: boolean;
}

export const SearchInput: React.FC<SearchInputProps> = ({ isExpanded = false }) => {
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { addRootNode, addChildNodes, tree } = useIdeaStore();
  
  const isCentered = !tree.rootId;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!inputValue.trim() || isLoading) return;
    
    setIsLoading(true);
    
    try {
      if (!tree.rootId) {
        const rootNodeId = addRootNode(inputValue.trim());
        
        const words = await generateRelatedWords(inputValue.trim(), 'basic');
        addChildNodes(rootNodeId, words);
      }
      
      setInputValue('');
    } catch (error) {
      console.error('Failed to generate words:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`
        ${isCentered 
          ? 'fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' 
          : 'relative'
        }
        w-full max-w-xl mx-auto
      `}
    >
      <div className={`
        relative flex items-center gap-3
        px-6 py-4
        bg-white/10 backdrop-blur-xl
        rounded-full
        border border-white/20
        shadow-2xl
        transition-all duration-500
        ${isCentered ? 'w-96' : 'w-full'}
        hover:bg-white/15
        hover:border-white/30
        focus-within:border-amber-400/50
        focus-within:shadow-amber-500/20
      `}>
        <div className="relative flex-shrink-0">
          {isLoading ? (
            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Sparkles className="w-6 h-6 text-amber-400" />
          )}
        </div>
        
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="输入关键词，开始创意发散..."
          disabled={isLoading}
          className="
            flex-1 bg-transparent
            text-white placeholder-white/50
            text-lg outline-none
            border-none
          "
        />
        
        <button
          type="submit"
          disabled={!inputValue.trim() || isLoading}
          className="
            flex-shrink-0
            px-4 py-2
            bg-gradient-to-r from-amber-500 to-amber-600
            hover:from-amber-400 hover:to-amber-500
            disabled:from-gray-600 disabled:to-gray-700
            text-white font-medium
            rounded-full
            transition-all duration-300
            flex items-center gap-2
            shadow-lg
            disabled:shadow-none
            transform disabled:scale-100
            hover:scale-105
            active:scale-95
          "
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>生成中...</span>
            </>
          ) : (
            <>
              <span>开始发散</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
      
      {isLoading && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full mt-4">
          <div className="flex items-center gap-2 text-white/60 text-sm">
            <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
            <span>正在思考中...</span>
          </div>
        </div>
      )}
    </form>
  );
};
