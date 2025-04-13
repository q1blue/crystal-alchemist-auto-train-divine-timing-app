import React, { useEffect, useRef } from 'react';
import p5 from 'p5';
import { Kaleidoscope } from './components/Kaleidoscope';
import { AIVisualizer } from './components/AIVisualizer';
import { HolographicBackground } from './components/HolographicBackground';

function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const p5Instance = useRef<p5>();

  useEffect(() => {
    if (!containerRef.current) return;

    // Initialize p5 sketch
    p5Instance.current = new p5((p: p5) => {
      let symmetry = 8;
      let angle = 360 / symmetry;

      p.setup = () => {
        const canvas = p.createCanvas(800, 800);
        canvas.parent(containerRef.current!);
        p.angleMode(p.DEGREES);
        p.background(0);
      };

      p.draw = () => {
        p.translate(p.width / 2, p.height / 2);

        if (p.mouseX > 0 && p.mouseX < p.width && p.mouseY > 0 && p.mouseY < p.height) {
          let mx = p.mouseX - p.width / 2;
          let my = p.mouseY - p.height / 2;
          let pmx = p.pmouseX - p.width / 2;
          let pmy = p.pmouseY - p.height / 2;

          if (p.mouseIsPressed) {
            for (let i = 0; i < symmetry; i++) {
              p.rotate(angle);
              
              // Draw the main line
              p.stroke(0, 255, 255, 100);
              p.strokeWeight(2);
              p.line(mx, my, pmx, pmy);

              // Mirror it
              p.push();
              p.scale(1, -1);
              p.line(mx, my, pmx, pmy);
              p.pop();
            }
          }
        }
      };

      p.keyPressed = () => {
        if (p.key === 'c') {
          p.background(0);
        }
      };
    });

    return () => {
      p5Instance.current?.remove();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      <HolographicBackground className="absolute inset-0 z-0" />
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        <h1 className="text-5xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-purple-500">
          Crystal Alchemist and Divine Timing
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Kaleidoscope Canvas */}
          <div className="bg-gray-900/80 backdrop-blur-lg rounded-lg p-4">
            <h2 className="text-xl mb-4">Interactive Kaleidoscope</h2>
            <div ref={containerRef} className="rounded-lg overflow-hidden" />
            <p className="mt-4 text-gray-400">
              Move your mouse and click to draw. Press 'C' to clear.
            </p>
          </div>

          {/* AI Visualization Panel */}
          <div className="bg-gray-900/80 backdrop-blur-lg rounded-lg p-4">
            <h2 className="text-xl mb-4">AI Pattern Analysis</h2>
            <AIVisualizer />
          </div>
        </div>

        {/* Featured Images */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <img 
            src="https://images.unsplash.com/photo-1519976867904-9ca21af6878b?auto=format&fit=crop&q=80" 
            alt="Sacred Geometry"
            className="rounded-lg w-full h-48 object-cover"
          />
          <img 
            src="https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&q=80" 
            alt="Divine Patterns"
            className="rounded-lg w-full h-48 object-cover"
          />
          <img 
            src="https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?auto=format&fit=crop&q=80" 
            alt="Cosmic Harmony"
            className="rounded-lg w-full h-48 object-cover"
          />
        </div>
      </div>
    </div>
  );
}

export default App;