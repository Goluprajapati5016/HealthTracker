import React, { useState } from 'react';
import { useHealth } from '../context/HealthContext';
import { Activity, Plus, Clock, Flame, Trash2, Target } from 'lucide-react';
import ProgressChart from './ProgressChart';

const ExerciseTracker: React.FC = () => {
  const { healthData, addExerciseEntry, deleteEntry } = useHealth();
  const [type, setType] = useState('');
  const [duration, setDuration] = useState('');
  const [calories, setCalories] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const exerciseTypes = [
    'Running', 'Cycling', 'Swimming', 'Weightlifting', 'Yoga',
    'Walking', 'Basketball', 'Tennis', 'Soccer', 'Dancing'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (type && duration && date) {
      addExerciseEntry({
        date,
        type,
        duration: parseInt(duration),
        calories: calories ? parseInt(calories) : undefined
      });
      setType('');
      setDuration('');
      setCalories('');
      setDate(new Date().toISOString().split('T')[0]);
    }
  };

  const getTotalDuration = () => {
    return healthData.exercise.reduce((total, entry) => total + entry.duration, 0);
  };

  const getTotalCalories = () => {
    return healthData.exercise.reduce((total, entry) => total + (entry.calories || 0), 0);
  };

  const getAverageDuration = () => {
    if (healthData.exercise.length === 0) return 0;
    return Math.round(getTotalDuration() / healthData.exercise.length);
  };

  const getWeeklyGoalProgress = () => {
    const weeklyGoal = 150; // 150 minutes per week WHO recommendation
    const lastWeek = new Date();
    lastWeek.setDate(lastWeek.getDate() - 7);
    
    const weeklyExercise = healthData.exercise
      .filter(entry => new Date(entry.date) >= lastWeek)
      .reduce((total, entry) => total + entry.duration, 0);
    
    return Math.min(100, (weeklyExercise / weeklyGoal) * 100);
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center justify-center">
          <Activity className="h-8 w-8 text-green-600 mr-3" />
          Exercise Tracker
        </h2>
        <p className="text-gray-600">Track your workouts and stay active</p>
      </div>

      {/* Exercise Entry Form */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Log Exercise</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
                Exercise Type
              </label>
              <select
                id="type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              >
                <option value="">Select exercise type</option>
                {exerciseTypes.map((exerciseType) => (
                  <option key={exerciseType} value={exerciseType}>
                    {exerciseType}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-2">
                Duration (minutes)
              </label>
              <input
                type="number"
                id="duration"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Enter duration"
                required
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="calories" className="block text-sm font-medium text-gray-700 mb-2">
                Calories Burned (optional)
              </label>
              <input
                type="number"
                id="calories"
                value={calories}
                onChange={(e) => setCalories(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Enter calories"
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
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              />
            </div>
          </div>
          <button
            type="submit"
            className="flex items-center justify-center w-full md:w-auto px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Exercise
          </button>
        </form>
      </div>

      {/* Exercise Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Total Time</h3>
            <Clock className="h-6 w-6 text-green-600" />
          </div>
          <p className="text-3xl font-bold text-green-600">{getTotalDuration()}</p>
          <p className="text-sm text-gray-600">minutes</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Calories Burned</h3>
            <Flame className="h-6 w-6 text-red-600" />
          </div>
          <p className="text-3xl font-bold text-red-600">{getTotalCalories()}</p>
          <p className="text-sm text-gray-600">calories</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Avg Duration</h3>
            <Activity className="h-6 w-6 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-blue-600">{getAverageDuration()}</p>
          <p className="text-sm text-gray-600">minutes</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Weekly Goal</h3>
            <Target className="h-6 w-6 text-purple-600" />
          </div>
          <div className="space-y-2">
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-purple-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${getWeeklyGoalProgress()}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-600">{Math.round(getWeeklyGoalProgress())}% of 150 min/week</p>
          </div>
        </div>
      </div>

      {/* Exercise Chart */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Exercise Duration Trend</h3>
        <ProgressChart
          data={healthData.exercise}
          dataKey="duration"
          color="#10B981"
          unit="min"
        />
      </div>

      {/* Recent Exercises */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Workouts</h3>
        {healthData.exercise.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No exercises logged yet. Add your first workout above!</p>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {healthData.exercise.slice().reverse().map((entry, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <Activity className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">{entry.type}</p>
                      <p className="text-sm text-gray-600">
                        {entry.duration} min • {entry.calories ? `${entry.calories} cal • ` : ''}
                        {new Date(entry.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => deleteEntry('exercise', healthData.exercise.length - 1 - index)}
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

export default ExerciseTracker;