import { create } from 'zustand';
import { IdeaNode, IdeaTree, Position, SpreadMode } from '../types';

interface IdeaStore {
  tree: IdeaTree;
  currentMode: SpreadMode;
  isLoading: boolean;
  
  addRootNode: (word: string) => string;
  addChildNodes: (parentId: string, words: string[]) => void;
  selectNode: (nodeId: string) => void;
  deselectNode: (nodeId: string) => void;
  toggleNodeExpanded: (nodeId: string) => void;
  setNodeLoading: (nodeId: string, isLoading: boolean) => void;
  updateNodePosition: (nodeId: string, position: Position) => void;
  setMode: (mode: SpreadMode) => void;
  deleteNode: (nodeId: string) => void;
  clearTree: () => void;
  resetTree: () => void;
}

const generateId = () => Math.random().toString(36).substr(2, 9);

const calculateNodePosition = (parentPos: Position, index: number, total: number, level: number): Position => {
  const baseDistance = 150;
  const distance = baseDistance + level * 50;
  const angle = (2 * Math.PI * index) / total - Math.PI / 2;
  
  return {
    x: parentPos.x + distance * Math.cos(angle),
    y: parentPos.y + distance * Math.sin(angle),
  };
};

const initialTree: IdeaTree = {
  rootId: null,
  nodes: new Map(),
  selectedIds: [],
};

export const useIdeaStore = create<IdeaStore>((set, get) => ({
  tree: initialTree,
  currentMode: 'basic',
  isLoading: false,

  addRootNode: (word: string) => {
    const id = generateId();
    const node: IdeaNode = {
      id,
      word,
      parentId: null,
      children: [],
      position: { x: 0, y: 0 },
      isSelected: false,
      isExpanded: true,
      isLoading: false,
      createdAt: Date.now(),
      mode: get().currentMode,
    };

    set((state) => {
      const newNodes = new Map(state.tree.nodes);
      newNodes.set(id, node);
      return {
        tree: {
          rootId: id,
          nodes: newNodes,
          selectedIds: [],
        },
      };
    });
    
    return id;
  },

  addChildNodes: (parentId: string, words: string[]) => {
    const parentNode = get().tree.nodes.get(parentId);
    if (!parentNode) return;

    const level = parentNode.parentId === null ? 1 : 0;
    const newNodes = new Map(get().tree.nodes);
    const childIds: string[] = [];

    words.forEach((wordObj, index) => {
      const word = typeof wordObj === 'string' ? wordObj : wordObj.word;
      const translation = typeof wordObj === 'object' ? wordObj.translation : undefined;
      
      const id = generateId();
      const position = calculateNodePosition(
        parentNode.position,
        index,
        words.length,
        level
      );

      const node: IdeaNode = {
        id,
        word,
        translation,
        parentId,
        children: [],
        position,
        isSelected: false,
        isExpanded: false,
        isLoading: false,
        createdAt: Date.now(),
        mode: get().currentMode,
      };

      newNodes.set(id, node);
      childIds.push(id);
    });

    const parent = newNodes.get(parentId);
    if (parent) {
      newNodes.set(parentId, {
        ...parent,
        children: childIds,
        isExpanded: true,
      });
    }

    set({ tree: { ...get().tree, nodes: newNodes } });
  },

  selectNode: (nodeId: string) => {
    set((state) => {
      const newNodes = new Map(state.tree.nodes);
      const node = newNodes.get(nodeId);
      
      if (node) {
        newNodes.set(nodeId, { ...node, isSelected: true });
      }

      return {
        tree: {
          ...state.tree,
          nodes: newNodes,
          selectedIds: [...state.tree.selectedIds, nodeId],
        },
      };
    });
  },

  deselectNode: (nodeId: string) => {
    set((state) => {
      const newNodes = new Map(state.tree.nodes);
      const node = newNodes.get(nodeId);
      
      if (node) {
        newNodes.set(nodeId, { ...node, isSelected: false });
      }

      return {
        tree: {
          ...state.tree,
          nodes: newNodes,
          selectedIds: state.tree.selectedIds.filter(id => id !== nodeId),
        },
      };
    });
  },

  toggleNodeExpanded: (nodeId: string) => {
    set((state) => {
      const newNodes = new Map(state.tree.nodes);
      const node = newNodes.get(nodeId);
      
      if (node) {
        newNodes.set(nodeId, { ...node, isExpanded: !node.isExpanded });
      }

      return {
        tree: { ...state.tree, nodes: newNodes },
      };
    });
  },

  setNodeLoading: (nodeId: string, isLoading: boolean) => {
    set((state) => {
      const newNodes = new Map(state.tree.nodes);
      const node = newNodes.get(nodeId);
      
      if (node) {
        newNodes.set(nodeId, { ...node, isLoading });
      }

      return {
        tree: { ...state.tree, nodes: newNodes },
        isLoading,
      };
    });
  },

  updateNodePosition: (nodeId: string, position: Position) => {
    set((state) => {
      const newNodes = new Map(state.tree.nodes);
      const node = newNodes.get(nodeId);
      
      if (node) {
        newNodes.set(nodeId, { ...node, position });
      }

      return {
        tree: { ...state.tree, nodes: newNodes },
      };
    });
  },

  setMode: (mode: SpreadMode) => {
    set({ currentMode: mode });
  },

  deleteNode: (nodeId: string) => {
    const node = get().tree.nodes.get(nodeId);
    if (!node) return;

    const deleteRecursive = (id: string, nodes: Map<string, IdeaNode>): Map<string, IdeaNode> => {
      const nodeToDelete = nodes.get(id);
      if (!nodeToDelete) return nodes;

      let newNodes = new Map(nodes);
      nodeToDelete.children.forEach(childId => {
        newNodes = deleteRecursive(childId, newNodes);
      });
      newNodes.delete(id);

      return newNodes;
    };

    set((state) => {
      let newNodes = deleteRecursive(nodeId, state.tree.nodes);

      if (node.parentId) {
        const parent = newNodes.get(node.parentId);
        if (parent) {
          newNodes.set(node.parentId, {
            ...parent,
            children: parent.children.filter(id => id !== nodeId),
          });
        }
      }

      return {
        tree: {
          rootId: state.tree.rootId === nodeId ? null : state.tree.rootId,
          nodes: newNodes,
          selectedIds: state.tree.selectedIds.filter(id => id !== nodeId && !newNodes.has(id)),
        },
      };
    });
  },

  clearTree: () => {
    set({ tree: initialTree, isLoading: false });
  },

  resetTree: () => {
    set({ tree: initialTree, currentMode: 'basic', isLoading: false });
  },
}));
