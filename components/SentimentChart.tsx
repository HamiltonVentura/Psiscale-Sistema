import React from 'react';
import { SentimentRecord } from '../types';

interface SentimentChartProps {
  data: SentimentRecord[];
  type: string;
  color: string;
}

export const SentimentChart: React.FC<SentimentChartProps> = ({ data, type, color }) => {
  // Filter data for this specific sentiment type and sort by date (mock assumes last 7 days)
  const chartData = data
    .filter(d => d.type === type)
    .slice(-7); 

  if (chartData.length === 0) return null;

  const height = 150;
  const width = 300;
  const padding = 20;
  
  // Calculate points
  const points = chartData.map((d, i) => {
    const x = padding + (i * ((width - padding * 2) / (Math.max(chartData.length - 1, 1))));
    // Invert Y because SVG 0 is at top. Intensity 10 should be at top (padding), 1 at bottom.
    const y = height - padding - ((d.intensity / 10) * (height - padding * 2));
    return `${x},${y}`;
  }).join(' ');

  // Area points (close the loop for fill)
  const areaPoints = `${points} ${width - padding},${height} ${padding},${height}`;

  return (
    <div className="bg-slate-900/40 border border-white/5 rounded-xl p-4 backdrop-blur-sm">
      <div className="flex justify-between items-center mb-4">
        <h4 className="text-white font-medium text-sm">{type}</h4>
        <span className="text-xs text-slate-400">Últimos 7 dias</span>
      </div>
      
      <div className="relative h-[150px] w-full flex items-center justify-center">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
          {/* Grid lines */}
          <line x1={padding} y1={padding} x2={width-padding} y2={padding} stroke="#334155" strokeDasharray="4" opacity="0.5" />
          <line x1={padding} y1={height/2} x2={width-padding} y2={height/2} stroke="#334155" strokeDasharray="4" opacity="0.5" />
          <line x1={padding} y1={height-padding} x2={width-padding} y2={height-padding} stroke="#334155" strokeDasharray="4" opacity="0.5" />

          {/* Area Fill */}
          <polygon points={areaPoints} fill={color} fillOpacity="0.1" />

          {/* Line */}
          <polyline 
            points={points} 
            fill="none" 
            stroke={color} 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />

          {/* Dots */}
          {chartData.map((d, i) => {
            const x = padding + (i * ((width - padding * 2) / (Math.max(chartData.length - 1, 1))));
            const y = height - padding - ((d.intensity / 10) * (height - padding * 2));
            return (
              <g key={i} className="group">
                <circle cx={x} cy={y} r="4" fill="#0f172a" stroke={color} strokeWidth="2" />
                {/* Tooltip on hover */}
                <rect x={x - 15} y={y - 30} width="30" height="20" rx="4" fill="#1e293b" className="opacity-0 group-hover:opacity-100 transition-opacity" />
                <text x={x} y={y - 16} textAnchor="middle" fontSize="10" fill="white" className="opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">{d.intensity}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="mt-2 flex justify-between text-xs text-slate-500">
        {chartData.map((d, i) => (
          <span key={i}>{d.date}</span>
        ))}
      </div>
    </div>
  );
};