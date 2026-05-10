import { create } from 'zustand';

// 定义类型（修复never/null类型问题）
type WordObj = {
  word: string;
  translation: string;
} | null | undefined;

interface IdeaStore {
  tree: {
    nodes: Record<string, { word: string; translation: string }>;
    rootId: string | null;
  };
  addChildNodes: (parentId: string, words: string[]) => void;
  getWordObj: (id: string) => WordObj;
}

export const useIdeaStore = create<IdeaStore>((set, get) => ({
  tree: {
    nodes: {},
    rootId: null,
  },

  // 修复点3：处理wordObj可能为null的情况
  getWordObj: (id: string) => {
    const node = get().tree.nodes[id];
    return node || null;
  },

  addChildNodes: (parentId: string, words: string[]) => {
    // 核心修复第85/86行never/null报错
    const wordObj = get().getWordObj(parentId);
    // 修复：可选链+默认值，避免null/never报错
    const currentWord = wordObj?.word || ''; 
    const currentTranslation = wordObj?.translation || ''; 

    set((state) => ({
      tree: {
        ...state.tree,
        nodes: {
          ...state.tree.nodes,
          // 示例逻辑：新增子节点
          [parentId]: { word: currentWord, translation: currentTranslation },
        },
      },
    }));
  },
}));