export type SpreadMode = 'basic' | 'reverse' | 'cross' | 'level' | 'converge';

export interface Position {
  x: number;
  y: number;
}

export interface IdeaNode {
  id: string;
  word: string;
  translation?: string;
  parentId: string | null;
  children: string[];
  position: Position;
  isSelected: boolean;
  isExpanded: boolean;
  isLoading: boolean;
  color?: string;
  note?: string;
  createdAt: number;
  mode: SpreadMode;
}

export interface IdeaTree {
  rootId: string | null;
  nodes: Map<string, IdeaNode>;
  selectedIds: string[];
}

export interface ImagePrompt {
  zh: string;
  en: string;
  details: {
    subject: string;
    style: string;
    lighting: string;
    material: string;
    composition: string;
    color: string;
    environment: string;
  };
}

export interface NewsItem {
  title: string;
  source: string;
  publishTime: string;
  url: string;
}

export interface User {
  id: string;
  phone?: string;
  email?: string;
  createdAt: number;
}

export interface Project {
  id: string;
  userId?: string;
  title: string;
  rootKeyword: string;
  treeData: IdeaTree;
  mode: SpreadMode;
  createdAt: number;
  updatedAt: number;
}

export interface ModeConfig {
  id: SpreadMode;
  name: string;
  description: string;
  icon: string;
}

export const SPREAD_MODES: ModeConfig[] = [
  { id: 'basic', name: '基础', description: '常规关联发散', icon: 'Sparkles' },
  { id: 'reverse', name: '逆向', description: '反向思考发散', icon: 'RefreshCw' },
  { id: 'cross', name: '跨界', description: '跨领域联想', icon: 'Puzzle' },
  { id: 'level', name: '层级', description: '纵深层次展开', icon: 'Layers' },
  { id: 'converge', name: '收敛', description: '聚焦目标收束', icon: 'Target' },
];
