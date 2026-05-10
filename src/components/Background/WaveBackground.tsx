import React, { useEffect, useRef } from 'react';
import { BackgroundConfig } from '../../stores/backgroundStore';

interface WaveBackgroundProps {
  config: BackgroundConfig;
}

export const WaveBackground: React.FC<WaveBackgroundProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let animationId: number;
    let time = 0;

    const colors = [
      'rgba(212, 175, 55, 0.1)',
      'rgba(157, 78, 221, 0.1)',
      'rgba(0, 212, 170, 0.1)',
      'rgba(123, 44, 191, 0.1)',
    ];

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.01;

      colors.forEach((color, index) => {
        const offset = index * Math.PI / 2;
        
        ctx.beginPath();
        ctx.moveTo(0, canvas.height);

        for (let x = 0; x <= canvas.width; x += 5) {
          const y = canvas.height / 2 + 
            Math.sin((x / canvas.width) * Math.PI * config.waveFrequency + time + offset) * config.waveAmplitude +
            Math.sin((x / canvas.width) * Math.PI * config.waveFrequency * 2 + time * 1.5 + offset) * (config.waveAmplitude / 2);
          ctx.lineTo(x, y);
        }

        ctx.lineTo(canvas.width, canvas.height);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.globalAlpha = config.opacity;
        ctx.fill();
      });

      ctx.globalAlpha = 1;
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, [config.waveAmplitude, config.waveFrequency, config.opacity]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0"
    />
  );
};
