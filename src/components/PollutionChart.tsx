import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface PollutionChartProps {
  sensorData: {
    noise: number;
    airQuality: number;
    visualPollution: number;
  };
}

export function PollutionChart({ sensorData }: PollutionChartProps) {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
    
    setData(prev => {
      const newData = [
        ...prev,
        {
          time: timeStr,
          noise: sensorData.noise,
          aqi: sensorData.airQuality / 5, // Scale down for visualization
          visual: sensorData.visualPollution
        }
      ].slice(-20); // Keep last 20 data points
      return newData;
    });
  }, [sensorData]);

  return (
    <Card className="p-6 bg-slate-900/70 border-emerald-500/30 backdrop-blur-sm">
      <h3 className="text-emerald-400 mb-4">Real-Time Pollution Trends</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis 
            dataKey="time" 
            stroke="#64748b"
            tick={{ fill: '#64748b', fontSize: 12 }}
          />
          <YAxis 
            stroke="#64748b"
            tick={{ fill: '#64748b', fontSize: 12 }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#0f172a', 
              border: '1px solid #10b981',
              borderRadius: '8px'
            }}
            labelStyle={{ color: '#10b981' }}
          />
          <Legend 
            wrapperStyle={{ color: '#64748b' }}
          />
          <Line 
            type="monotone" 
            dataKey="noise" 
            stroke="#10b981" 
            strokeWidth={2}
            dot={false}
            name="Noise (dB)"
          />
          <Line 
            type="monotone" 
            dataKey="aqi" 
            stroke="#3b82f6" 
            strokeWidth={2}
            dot={false}
            name="AQI"
          />
          <Line 
            type="monotone" 
            dataKey="visual" 
            stroke="#f59e0b" 
            strokeWidth={2}
            dot={false}
            name="Visual (%)"
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
