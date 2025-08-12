import React, { useState } from 'react';
import { useHealth } from '../context/HealthContext';
import { Moon, Plus, Clock, Star, Trash2, Target } from 'lucide-react';
import ProgressChart from './ProgressChart';

const SleepTracker: React.FC = () => {
  const { healthData, addSleepEntry, deleteEntry } = useHealth();
  const [hours, setHours] = useState('');
  const [quality, setQuality] = useState(5);
  const [bedtime, setBedtime] = useState('22:00');
  const [wakeup, setWakeup] = useState('07:00');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (hours && bedtime && wakeup && date) {
      addSleepEntry({
        date,
        hours: parseFloat(hours),
        quality,
        bedtime,
        wakeup
      });
      setHours('');
      setQuality(5);
      setBedtime('22:00');
      setWakeup('07:00');
      setDate(new Date().toISOString().split('T')[0]);
    }
  };

  const getAverageHours = () => {
    if (healthData.sleep.length === 0) return 0;
    const total = healthData.sleep.reduce((sum, entry) => sum + entry.hours, 0);
    return (total / healthData.sleep.length).toFixed(1);
  };

  const getAverageQuality = () => {
    if (healthData.sleep.length === 0) return 0;
    const total = healthData.sleep.reduce((sum, entry) => sum + entry.quality, 0);
    return (total / healthData.sleep.length).toFixed(1);
  };

  const getSleepGoalProgress = () => {
    const goalHours = 8;
    const averageHours = parseFloat(getAverageHours());
    return Math.min(100, (averageHours / goalHours) * 100);
  };

  const renderStars = (rating: number, interactive: boolean = false, onChange?: (rating: number) => void) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-5 w-5 ${
              star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
            } ${interactive ? 'cursor-pointer hover:text-yellow-400' : ''}`}
            onClick={interactive && onChange ? () => onChange(star) : undefined}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center justify-center">
          <Moon className="h-8 w-8 text-purple-600 mr-3" />
          Sleep Tracker
        </h2>
        <p className="text-gray-600">Monitor your sleep patterns for better rest</p>
      </div>

      {/* Sleep Entry Form */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Log Sleep</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="hours" className="block text-sm font-medium text-gray-700 mb-2">
                Hours Slept
              </label>
              <input
                type="number"
                id="hours"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                step="0.5"
                min="0"
                max="24"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Enter hours"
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
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="bedtime" className="block text-sm font-medium text-gray-700 mb-2">
                Bedtime
              </label>
              <input
                type="time"
                id="bedtime"
                value={bedtime}
                onChange={(e) => setBedtime(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              />
            </div>
            <div>
              <label htmlFor="wakeup" className="block text-sm font-medium text-gray-700 mb-2">
                Wake Up Time
              </label>
              <input
                type="time"
                id="wakeup"
                value={wakeup}
                onChange={(e) => setWakeup(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sleep Quality (1-5 stars)
            </label>
            {renderStars(quality, true, setQuality)}
          </div>
          <button
            type="submit"
            className="flex items-center justify-center w-full md:w-auto px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Sleep Entry
          </button>
        </form>
      </div>

      {/* Sleep Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Avg Hours</h3>
            <Clock className="h-6 w-6 text-purple-600" />
          </div>
          <p className="text-3xl font-bold text-purple-600">{getAverageHours()}</p>
          <p className="text-sm text-gray-600">hours per night</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Avg Quality</h3>
            <Star className="h-6 w-6 text-yellow-500" />
          </div>
          <p className="text-3xl font-bold text-yellow-500">{getAverageQuality()}</p>
          <p className="text-sm text-gray-600">out of 5 stars</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Sleep Goal</h3>
            <Target className="h-6 w-6 text-green-600" />
          </div>
          <div className="space-y-2">
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-green-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${getSleepGoalProgress()}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-600">{Math.round(getSleepGoalProgress())}% of 8 hrs</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Total Entries</h3>
            <Moon className="h-6 w-6 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-blue-600">{healthData.sleep.length}</p>
          <p className="text-sm text-gray-600">nights tracked</p>
        </div>
      </div>

      {/* Sleep Chart */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Sleep Hours Trend</h3>
        <ProgressChart
          data={healthData.sleep}
          dataKey="hours"
          color="#7C3AED"
          unit="hrs"
        />
      </div>

      {/* Recent Sleep Entries */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Sleep Logs</h3>
        {healthData.sleep.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No sleep entries yet. Add your first sleep log above!</p>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {healthData.sleep.slice().reverse().map((entry, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <Moon className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">{entry.hours} hours</p>
                      <div className="flex items-center space-x-2 mt-1">
                        {renderStars(entry.quality)}
                        <span className="text-sm text-gray-600">
                          • {entry.bedtime} - {entry.wakeup} • {new Date(entry.date).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => deleteEntry('sleep', healthData.sleep.length - 1 - index)}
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

export default SleepTracker;