import React from 'react';
import { BackgroundConfig } from '../../stores/backgroundStore';

interface ImageBackgroundProps {
  config: BackgroundConfig;
}

export const ImageBackground: React.FC<ImageBackgroundProps> = ({ config }) => {
  return (
    <div
      className="absolute inset-0 pointer-events-none z-0"
      style={{
        backgroundImage: config.imageUrl ? `url(${config.imageUrl})` : undefined,
        backgroundPosition: config.imagePosition,
        backgroundSize: config.imageSize,
        backgroundRepeat: config.imageRepeat,
        opacity: config.opacity,
        filter: config.blur ? `blur(${config.blur}px)` : undefined,
      }}
    />
  );
};
