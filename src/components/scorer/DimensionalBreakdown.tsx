import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

interface DimensionalBreakdownProps {
  scores: Record<string, number>;
}

export const DimensionalBreakdown: React.FC<DimensionalBreakdownProps> = ({ scores }) => {
  const data = Object.entries(scores).map(([key, value]) => ({
    name: key.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
    score: value,
  }));

  const getBarColor = (score: number) => {
    if (score >= 90) return "#2B6CB0";
    if (score >= 75) return "#38A169";
    if (score >= 55) return "#D69E2E";
    if (score >= 30) return "#DD6B20";
    return "#E53E3E";
  };

  return (
    <div className="h-[400px] w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#E2E8F0" />
          <XAxis type="number" domain={[0, 100]} hide />
          <YAxis 
            dataKey="name" 
            type="category" 
            width={120}
            tick={{ fontSize: 12, fontWeight: 500, fill: "#718096" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip 
            cursor={{ fill: "transparent" }}
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="bg-white border p-2 shadow-sm rounded text-xs font-bold">
                    {payload[0].value}%
                  </div>
                );
              }
              return null;
            }}
          />
          <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={24}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getBarColor(entry.score)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
