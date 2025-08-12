import React, { useState } from 'react';
import { useHealth } from '../context/HealthContext';
import { Scale, Plus, Target, Trash2, TrendingUp, TrendingDown } from 'lucide-react';
import ProgressChart from './ProgressChart';

const WeightTracker: React.FC = () => {
  const { healthData, addWeightEntry, deleteEntry } = useHealth();
  const [weight, setWeight] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [weightGoal, setWeightGoal] = useState('170');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (weight && date) {
      addWeightEntry({
        date,
        weight: parseFloat(weight)
      });
      setWeight('');
      setDate(new Date().toISOString().split('T')[0]);
    }
  };

  const calculateProgress = () => {
    if (healthData.weight.length === 0) return 0;
    const currentWeight = healthData.weight[healthData.weight.length - 1].weight;
    const goal = parseFloat(weightGoal);
    const startWeight = healthData.weight[0].weight;
    
    if (startWeight === goal) return 100;
    return Math.max(0, Math.min(100, ((startWeight - currentWeight) / (startWeight - goal)) * 100));
  };

  const getWeightTrend = () => {
    if (healthData.weight.length < 2) return null;
    const recent = healthData.weight.slice(-2);
    const trend = recent[1].weight - recent[0].weight;
    return trend;
  };

  const trend = getWeightTrend();

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center justify-center">
          <Scale className="h-8 w-8 text-blue-600 mr-3" />
          Weight Tracker
        </h2>
        <p className="text-gray-600">Monitor your weight progress and achieve your goals</p>
      </div>

      {/* Weight Entry Form */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Log Weight</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-2">
                Weight (lbs)
              </label>
              <input
                type="number"
                id="weight"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                step="0.1"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter weight"
                required
              />
            </div>
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                Date
              </label>
              <input
                type="date"
                id="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          </div>
          <button
            type="submit"
            className="flex items-center justify-center w-full md:w-auto px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Entry
          </button>
        </form>
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Current Weight</h3>
            <Scale className="h-6 w-6 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-blue-600">
            {healthData.weight.length > 0 ? `${healthData.weight[healthData.weight.length - 1].weight} lbs` : 'No data'}
          </p>
          {trend !== null && (
            <div className="flex items-center mt-2">
              {trend > 0 ? (
                <TrendingUp className="h-4 w-4 text-red-500 mr-1" />
              ) : (
                <TrendingDown className="h-4 w-4 text-green-500 mr-1" />
              )}
              <span className={`text-sm font-medium ${trend > 0 ? 'text-red-500' : 'text-green-500'}`}>
                {Math.abs(trend).toFixed(1)} lbs
              </span>
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Goal Progress</h3>
            <Target className="h-6 w-6 text-green-600" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Target Weight</span>
              <input
                type="number"
                value={weightGoal}
                onChange={(e) => setWeightGoal(e.target.value)}
                className="w-20 px-2 py-1 text-sm border border-gray-300 rounded"
              />
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-green-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${calculateProgress()}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-600">{Math.round(calculateProgress())}% Complete</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Total Entries</h3>
            <Scale className="h-6 w-6 text-purple-600" />
          </div>
          <p className="text-3xl font-bold text-purple-600">{healthData.weight.length}</p>
          <p className="text-sm text-gray-600 mt-2">Weight recordings</p>
        </div>
      </div>

      {/* Weight Chart */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Weight Progress Chart</h3>
        <ProgressChart
          data={healthData.weight}
          dataKey="weight"
          color="#3B82F6"
          unit="lbs"
        />
      </div>

      {/* Recent Entries */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Entries</h3>
        {healthData.weight.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No weight entries yet. Add your first entry above!</p>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {healthData.weight.slice().reverse().map((entry, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div>
                  <p className="font-semibold text-gray-800">{entry.weight} lbs</p>
                  <p className="text-sm text-gray-600">{new Date(entry.date).toLocaleDateString()}</p>
                </div>
                <button
                  onClick={() => deleteEntry('weight', healthData.weight.length - 1 - index)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WeightTracker;