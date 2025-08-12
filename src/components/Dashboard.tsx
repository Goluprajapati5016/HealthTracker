import React from 'react';
import { useHealth } from '../context/HealthContext';
import MetricCard from './MetricCard';
import ProgressChart from './ProgressChart';
import { Scale, Activity, Moon, Heart, Target, Calendar } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { healthData } = useHealth();

  const getLatestMetric = (data: any[], key: string) => {
    return data.length > 0 ? data[data.length - 1][key] : 0;
  };

  const getAverageMetric = (data: any[], key: string) => {
    if (data.length === 0) return 0;
    const sum = data.reduce((acc, item) => acc + item[key], 0);
    return Math.round(sum / data.length);
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Health Dashboard</h2>
        <p className="text-gray-600">Track your wellness journey</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          icon={Scale}
          title="Current Weight"
          value={`${getLatestMetric(healthData.weight, 'weight')} lbs`}
          change="+2.1%"
          color="blue"
        />
        <MetricCard
          icon={Activity}
          title="Avg Exercise"
          value={`${getAverageMetric(healthData.exercise, 'duration')} min`}
          change="+5.4%"
          color="green"
        />
        <MetricCard
          icon={Moon}
          title="Avg Sleep"
          value={`${(getAverageMetric(healthData.sleep, 'hours'))} hrs`}
          change="+1.2%"
          color="purple"
        />
        <MetricCard
          icon={Heart}
          title="Blood Pressure"
          value={`${getLatestMetric(healthData.bloodPressure, 'systolic')}/${getLatestMetric(healthData.bloodPressure, 'diastolic')}`}
          change="-2.1%"
          color="red"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <Scale className="h-6 w-6 text-blue-600 mr-2" />
            Weight Progress
          </h3>
          <ProgressChart
            data={healthData.weight}
            dataKey="weight"
            color="#3B82F6"
            unit="lbs"
          />
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <Activity className="h-6 w-6 text-green-600 mr-2" />
            Exercise Duration
          </h3>
          <ProgressChart
            data={healthData.exercise}
            dataKey="duration"
            color="#10B981"
            unit="min"
          />
        </div>
      </div>

      {/* Goals Section */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
          <Target className="h-6 w-6 text-orange-600 mr-2" />
          Health Goals
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
              <Scale className="h-8 w-8 text-white" />
            </div>
            <h4 className="font-semibold text-gray-800">Weight Goal</h4>
            <p className="text-sm text-gray-600 mt-1">Target: 170 lbs</p>
            <div className="w-full bg-blue-200 rounded-full h-2 mt-3">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
            </div>
            <p className="text-xs text-gray-500 mt-1">75% Complete</p>
          </div>
          
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
              <Activity className="h-8 w-8 text-white" />
            </div>
            <h4 className="font-semibold text-gray-800">Exercise Goal</h4>
            <p className="text-sm text-gray-600 mt-1">Target: 30 min/day</p>
            <div className="w-full bg-green-200 rounded-full h-2 mt-3">
              <div className="bg-green-600 h-2 rounded-full" style={{ width: '60%' }}></div>
            </div>
            <p className="text-xs text-gray-500 mt-1">60% Complete</p>
          </div>
          
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
              <Moon className="h-8 w-8 text-white" />
            </div>
            <h4 className="font-semibold text-gray-800">Sleep Goal</h4>
            <p className="text-sm text-gray-600 mt-1">Target: 8 hrs/night</p>
            <div className="w-full bg-purple-200 rounded-full h-2 mt-3">
              <div className="bg-purple-600 h-2 rounded-full" style={{ width: '85%' }}></div>
            </div>
            <p className="text-xs text-gray-500 mt-1">85% Complete</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;