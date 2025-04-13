import React, { useEffect, useRef } from 'react';
import p5 from 'p5';

interface HolographicBackgroundProps {
  className?: string;
}

export const HolographicBackground: React.FC<HolographicBackgroundProps> = ({ className }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const p5Instance = useRef<p5>();

  useEffect(() => {
    if (!containerRef.current) return;

    p5Instance.current = new p5((p: p5) => {
      let particles: Array<{ x: number; y: number; speed: number; size: number }> = [];
      const numParticles = 100;

      p.setup = () => {
        const canvas = p.createCanvas(window.innerWidth, window.innerHeight);
        canvas.parent(containerRef.current!);
        
        // Initialize particles
        for (let i = 0; i < numParticles; i++) {
          particles.push({
            x: p.random(p.width),
            y: p.random(p.height),
            speed: p.random(0.5, 2),
            size: p.random(2, 6)
          });
        }
      };

      p.draw = () => {
        p.background(0, 10);
        
        // Update and draw particles
        particles.forEach(particle => {
          particle.y -= particle.speed;
          if (particle.y < 0) particle.y = p.height;
          
          const alpha = p.map(p.sin(p.frameCount * 0.02), -1, 1, 50, 150);
          p.fill(0, 255, 255, alpha);
          p.noStroke();
          p.circle(particle.x, particle.y, particle.size);
        });
      };

      p.windowResized = () => {
        p.resizeCanvas(window.innerWidth, window.innerHeight);
      };
    });

    return () => {
      p5Instance.current?.remove();
    };
  }, []);

  return <div ref={containerRef} className={className} />;
};