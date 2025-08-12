import React from 'react';

interface ProgressChartProps {
  data: any[];
  dataKey: string;
  color: string;
  unit: string;
}

const ProgressChart: React.FC<ProgressChartProps> = ({ data, dataKey, color, unit }) => {
  const maxValue = Math.max(...data.map(item => item[dataKey]), 0);
  const minValue = Math.min(...data.map(item => item[dataKey]), 0);
  
  return (
    <div className="h-64">
      {data.length === 0 ? (
        <div className="flex items-center justify-center h-full text-gray-500">
          No data available
        </div>
      ) : (
        <div className="flex items-end justify-between h-full space-x-2">
          {data.slice(-7).map((item, index) => {
            const height = ((item[dataKey] - minValue) / (maxValue - minValue)) * 100;
            return (
              <div key={index} className="flex flex-col items-center flex-1">
                <div
                  className="w-full rounded-t-md transition-all duration-300 hover:opacity-75 relative group"
                  style={{ 
                    height: `${Math.max(height, 5)}%`,
                    backgroundColor: color,
                    minHeight: '20px'
                  }}
                >
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                    {item[dataKey]} {unit}
                  </div>
                </div>
                <span className="text-xs text-gray-500 mt-2">
                  {new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ProgressChart;