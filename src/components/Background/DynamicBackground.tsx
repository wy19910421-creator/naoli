import React from 'react';
import { useBackgroundStore } from '../../stores/backgroundStore';
import { ParticleBackground } from './ParticleBackground';
import { WaveBackground } from './WaveBackground';
import { ImageBackground } from './ImageBackground';
import { StarryBackground } from './StarryBackground';

export const DynamicBackground: React.FC = () => {
  const { config } = useBackgroundStore();

  const renderBackground = () => {
    switch (config.type) {
      case 'solid':
        return (
          <div
            className="absolute inset-0 pointer-events-none z-0"
            style={{
              backgroundColor: config.solidColor,
              opacity: config.opacity,
              filter: config.blur ? `blur(${config.blur}px)` : undefined,
            }}
          />
        );

      case 'gradient':
        return (
          <div
            className={`absolute inset-0 pointer-events-none z-0 bg-gradient-${config.gradientDirection}`}
            style={{
              backgroundImage: `linear-gradient(${config.gradientDirection}, ${config.gradientColors.join(', ')})`,
              opacity: config.opacity,
              filter: config.blur ? `blur(${config.blur}px)` : undefined,
            }}
          />
        );

      case 'image':
        return <ImageBackground config={config} />;

      case 'particle':
        return (
          <>
            <div
              className="absolute inset-0 pointer-events-none z-0"
              style={{ backgroundColor: '#0a0a0f', opacity: config.opacity }}
            />
            <ParticleBackground config={config} />
          </>
        );

      case 'wave':
        return (
          <>
            <div
              className="absolute inset-0 pointer-events-none z-0"
              style={{ backgroundColor: '#1a0a2e', opacity: config.opacity }}
            />
            <WaveBackground config={config} />
          </>
        );

      case 'starry':
        return <StarryBackground />;

      default:
        return <StarryBackground />;
    }
  };

  return (
    <div className="fixed inset-0">
      {renderBackground()}
      
      <div 
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: 'radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.3) 100%)',
        }}
      />
    </div>
  );
};
