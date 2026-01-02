import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ZAxis } from 'recharts';
import SectionHeading from './SectionHeading';
import { AnalyticsCategory } from '../types';

const data01 = [
  { x: 10, y: 30, z: 200, name: 'Team A' },
  { x: 30, y: 200, z: 260, name: 'Team B' },
  { x: 45, y: 100, z: 400, name: 'Team C' },
  { x: 50, y: 400, z: 280, name: 'Team D' },
  { x: 70, y: 150, z: 500, name: 'Team E' },
  { x: 100, y: 250, z: 200, name: 'Team F' },
];

const data02 = [
  { x: 30, y: 20, z: 60, name: 'Metric X' },
  { x: 50, y: 180, z: 200, name: 'Metric Y' },
  { x: 75, y: 240, z: 100, name: 'Metric Z' },
  { x: 100, y: 100, z: 160, name: 'Metric W' },
  { x: 250, y: 30, z: 130, name: 'Metric V' },
  { x: 160, y: 20, z: 110, name: 'Metric U' },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-dai-card border border-white/20 p-3 shadow-xl rounded-none">
        <p className="text-white font-bold">{payload[0].payload.name}</p>
        <p className="text-dai-blue text-sm">Productivity: {payload[0].value}</p>
        <p className="text-dai-purple text-sm">Engagement: {payload[1].value}</p>
      </div>
    );
  }
  return null;
};

const AnalyticsDemo: React.FC = () => {
  return (
    <section id="analytics" className="py-24 bg-dai-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-12">
          <div className="md:w-1/3">
            <SectionHeading 
              subtitle="Data Visualization"
              title="See The Invisible"
            />
            <p className="text-dai-muted mb-6">
              Our <span className="text-white font-semibold">People Analytics</span> dashboard helps you visualize workforce clusters. We identify high-performance nodes and potential burnout zones before they become critical issues.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-dai-blue rounded-full" />
                <span className="text-sm text-white">High Engagement Clusters</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-dai-purple rounded-full" />
                <span className="text-sm text-white">Efficiency Outliers</span>
              </div>
            </div>
          </div>

          <div className="md:w-2/3 h-[400px] bg-dai-card/50 border border-white/5 p-4 rounded-lg relative overflow-hidden">
             {/* Scanline Effect */}
             <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dai-blue/5 to-transparent h-[10px] w-full animate-[float_4s_linear_infinite]" style={{ opacity: 0.3, pointerEvents: 'none' }} />

            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart
                margin={{
                  top: 20,
                  right: 20,
                  bottom: 20,
                  left: 20,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis type="number" dataKey="x" name="stature" unit="" stroke="#666" tick={{fill: '#666'}} />
                <YAxis type="number" dataKey="y" name="weight" unit="" stroke="#666" tick={{fill: '#666'}} />
                <ZAxis type="number" dataKey="z" range={[60, 400]} name="score" unit="" />
                <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
                <Scatter name="Engagement" data={data01} fill="#00f0ff" shape="circle" />
                <Scatter name="Efficiency" data={data02} fill="#7000ff" shape="square" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AnalyticsDemo;