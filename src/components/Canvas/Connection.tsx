import React from 'react';
import { Position } from '../../types';

interface ConnectionProps {
  from: Position;
  to: Position;
}

export const Connection: React.FC<ConnectionProps> = ({ from, to }) => {
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  
  const controlOffset = Math.abs(to.x - from.x) * 0.3;
  
  const path = `
    M ${from.x} ${from.y}
    Q ${from.x + controlOffset} ${from.y},
      ${midX} ${midY}
    Q ${to.x - controlOffset} ${to.y},
      ${to.x} ${to.y}
  `;
  
  return (
    <g>
      <path
        d={path}
        fill="none"
        stroke="url(#lineGradient)"
        strokeWidth="2"
        opacity="0.6"
        className="transition-all duration-500"
      />
      <path
        d={path}
        fill="none"
        stroke="rgba(255, 255, 255, 0.1)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </g>
  );
};
