import React, { useEffect, useState } from 'react';
import { CircleIcon, BrainCircuitIcon } from 'lucide-react';

interface PatternMetrics {
  complexity: number;
  symmetry: number;
  energy: number;
}

export function AIVisualizer() {
  const [metrics, setMetrics] = useState<PatternMetrics>({
    complexity: 0,
    symmetry: 0,
    energy: 0,
  });

  useEffect(() => {
    // Simulate AI analysis with random updates
    const interval = setInterval(() => {
      setMetrics({
        complexity: Math.random(),
        symmetry: Math.random(),
        energy: Math.random(),
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <MetricCard
          title="Pattern Complexity"
          value={metrics.complexity}
          icon={<CircleIcon className="w-5 h-5" />}
        />
        <MetricCard
          title="Symmetry Score"
          value={metrics.symmetry}
          icon={<BrainCircuitIcon className="w-5 h-5" />}
        />
      </div>

      <div className="bg-gray-800 p-4 rounded-lg">
        <h3 className="text-lg mb-2">Pattern Energy</h3>
        <div className="h-4 bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-cyan-500 transition-all duration-500"
            style={{ width: `${metrics.energy * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, icon }: { title: string; value: number; icon: React.ReactNode }) {
  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <div className="flex items-center gap-2 mb-2">
        {icon}
        <h3 className="text-sm">{title}</h3>
      </div>
      <p className="text-2xl font-bold">{(value * 100).toFixed(0)}%</p>
    </div>
  );
}