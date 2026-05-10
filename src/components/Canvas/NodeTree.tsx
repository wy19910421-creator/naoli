import React, { useMemo } from 'react';
import { IdeaNodeComponent } from './IdeaNode';
import { Connection } from './Connection';
import { useIdeaStore } from '../../stores/ideaStore';
import { useUIStore } from '../../stores/uiStore';
import { generateRelatedWords } from '../../services/doubao';

export const NodeTree: React.FC = () => {
  const { tree, addChildNodes, selectNode, toggleNodeExpanded, setNodeLoading } = useIdeaStore();
  const { openPromptModal } = useUIStore();
  
  const visibleNodes = useMemo(() => {
    const nodes = Array.from(tree.nodes.values());
    
    return nodes.filter(node => {
      if (!tree.rootId) return true;
      
      if (node.parentId === null) return true;
      
      if (tree.selectedIds.includes(node.parentId)) return true;
      
      let parent = tree.nodes.get(node.parentId);
      while (parent) {
        if (parent.parentId === null) return true;
        if (tree.selectedIds.includes(parent.parentId)) return true;
        parent = tree.nodes.get(parent.parentId);
      }
      
      return false;
    });
  }, [tree.nodes, tree.rootId, tree.selectedIds]);

  const connections = useMemo(() => {
    const conns: Array<{ from: { x: number; y: number }; to: { x: number; y: number }; key: string }> = [];
    
    visibleNodes.forEach(node => {
      if (node.parentId) {
        const parent = tree.nodes.get(node.parentId);
        if (parent && (node.isExpanded || parent.isExpanded)) {
          conns.push({
            from: parent.position,
            to: node.position,
            key: `${parent.id}-${node.id}`,
          });
        }
      }
    });
    
    return conns;
  }, [visibleNodes, tree.nodes]);

  const handleNodeClick = async (nodeId: string) => {
    const node = tree.nodes.get(nodeId);
    if (!node) return;
    
    if (node.isSelected) {
      return;
    }
    
    selectNode(nodeId);
    
    if (node.children.length === 0 && tree.rootId !== nodeId) {
      setNodeLoading(nodeId, true);
      
      try {
        const words = await generateRelatedWords(node.word, node.mode);
        addChildNodes(nodeId, words);
      } catch (error) {
        console.error('Failed to generate words:', error);
      } finally {
        setNodeLoading(nodeId, false);
      }
    }
  };

  const handleGeneratePrompt = (nodeId: string) => {
    selectNode(nodeId);
    openPromptModal(nodeId);
  };

  return (
    <div className="relative w-full h-full overflow-hidden">
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 0 }}
      >
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(16, 185, 129, 0.6)" />
            <stop offset="100%" stopColor="rgba(212, 175, 55, 0.6)" />
          </linearGradient>
        </defs>
        
        {connections.map(conn => (
          <Connection
            key={conn.key}
            from={conn.from}
            to={conn.to}
          />
        ))}
      </svg>
      
      {visibleNodes.map(node => (
        <IdeaNodeComponent
          key={node.id}
          node={node}
          onExpand={() => toggleNodeExpanded(node.id)}
          onSelect={() => handleNodeClick(node.id)}
          onGeneratePrompt={() => handleGeneratePrompt(node.id)}
        />
      ))}
    </div>
  );
};
