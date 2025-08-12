import React, { useState } from 'react';
import { useHealth } from '../context/HealthContext';
import { Heart, Plus, Activity, AlertTriangle, CheckCircle, Trash2 } from 'lucide-react';
import ProgressChart from './ProgressChart';

const BloodPressureTracker: React.FC = () => {
  const { healthData, addBloodPressureEntry, deleteEntry } = useHealth();
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [pulse, setPulse] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (systolic && diastolic && date) {
      addBloodPressureEntry({
        date,
        systolic: parseInt(systolic),
        diastolic: parseInt(diastolic),
        pulse: pulse ? parseInt(pulse) : undefined
      });
      setSystolic('');
      setDiastolic('');
      setPulse('');
      setDate(new Date().toISOString().split('T')[0]);
    }
  };

  const getBloodPressureCategory = (sys: number, dia: number) => {
    if (sys < 120 && dia < 80) {
      return { category: 'Normal', color: 'text-green-600', bgColor: 'bg-green-50', icon: CheckCircle };
    } else if (sys < 130 && dia < 80) {
      return { category: 'Elevated', color: 'text-yellow-600', bgColor: 'bg-yellow-50', icon: AlertTriangle };
    } else if (sys < 140 || dia < 90) {
      return { category: 'High Stage 1', color: 'text-orange-600', bgColor: 'bg-orange-50', icon: AlertTriangle };
    } else if (sys < 180 || dia < 120) {
      return { category: 'High Stage 2', color: 'text-red-600', bgColor: 'bg-red-50', icon: AlertTriangle };
    } else {
      return { category: 'Crisis', color: 'text-red-800', bgColor: 'bg-red-100', icon: AlertTriangle };
    }
  };

  const getAverageBP = () => {
    if (healthData.bloodPressure.length === 0) return { systolic: 0, diastolic: 0 };
    const totalSys = healthData.bloodPressure.reduce((sum, entry) => sum + entry.systolic, 0);
    const totalDia = healthData.bloodPressure.reduce((sum, entry) => sum + entry.diastolic, 0);
    return {
      systolic: Math.round(totalSys / healthData.bloodPressure.length),
      diastolic: Math.round(totalDia / healthData.bloodPressure.length)
    };
  };

  const getAveragePulse = () => {
    const entriesWithPulse = healthData.bloodPressure.filter(entry => entry.pulse);
    if (entriesWithPulse.length === 0) return 0;
    const totalPulse = entriesWithPulse.reduce((sum, entry) => sum + (entry.pulse || 0), 0);
    return Math.round(totalPulse / entriesWithPulse.length);
  };

  const averageBP = getAverageBP();
  const currentCategory = getBloodPressureCategory(averageBP.systolic, averageBP.diastolic);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center justify-center">
          <Heart className="h-8 w-8 text-red-600 mr-3" />
          Blood Pressure Tracker
        </h2>
        <p className="text-gray-600">Monitor your cardiovascular health</p>
      </div>

      {/* Blood Pressure Entry Form */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Log Blood Pressure</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="systolic" className="block text-sm font-medium text-gray-700 mb-2">
                Systolic (mmHg)
              </label>
              <input
                type="number"
                id="systolic"
                value={systolic}
                onChange={(e) => setSystolic(e.target.value)}
                min="70"
                max="250"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="120"
                required
              />
            </div>
            <div>
              <label htmlFor="diastolic" className="block text-sm font-medium text-gray-700 mb-2">
                Diastolic (mmHg)
              </label>
              <input
                type="number"
                id="diastolic"
                value={diastolic}
                onChange={(e) => setDiastolic(e.target.value)}
                min="40"
                max="150"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="80"
                required
              />
            </div>
            <div>
              <label htmlFor="pulse" className="block text-sm font-medium text-gray-700 mb-2">
                Pulse (bpm, optional)
              </label>
              <input
                type="number"
                id="pulse"
                value={pulse}
                onChange={(e) => setPulse(e.target.value)}
                min="30"
                max="200"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="70"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                Date
              </label>
              <input
                type="date"
                id="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                required
              />
            </div>
          </div>
          <button
            type="submit"
            className="flex items-center justify-center w-full md:w-auto px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Reading
          </button>
        </form>
      </div>

      {/* BP Category Info */}
      <div className={`${currentCategory.bgColor} rounded-xl p-6 border-2 border-opacity-20`}>
        <div className="flex items-center space-x-3">
          <currentCategory.icon className={`h-8 w-8 ${currentCategory.color}`} />
          <div>
            <h3 className={`text-xl font-semibold ${currentCategory.color}`}>
              Current Category: {currentCategory.category}
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Based on your average readings: {averageBP.systolic}/{averageBP.diastolic} mmHg
            </p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-5 gap-3 text-xs">
          <div className="bg-green-100 p-3 rounded-lg text-center">
            <div className="font-semibold text-green-800">Normal</div>
            <div className="text-green-600">&lt;120 and &lt;80</div>
          </div>
          <div className="bg-yellow-100 p-3 rounded-lg text-center">
            <div className="font-semibold text-yellow-800">Elevated</div>
            <div className="text-yellow-600">120-129 and &lt;80</div>
          </div>
          <div className="bg-orange-100 p-3 rounded-lg text-center">
            <div className="font-semibold text-orange-800">Stage 1</div>
            <div className="text-orange-600">130-139 or 80-89</div>
          </div>
          <div className="bg-red-100 p-3 rounded-lg text-center">
            <div className="font-semibold text-red-800">Stage 2</div>
            <div className="text-red-600">140+ or 90+</div>
          </div>
          <div className="bg-red-200 p-3 rounded-lg text-center">
            <div className="font-semibold text-red-900">Crisis</div>
            <div className="text-red-700">180+ or 120+</div>
          </div>
        </div>
      </div>

      {/* BP Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Average BP</h3>
            <Heart className="h-6 w-6 text-red-600" />
          </div>
          <p className="text-3xl font-bold text-red-600">
            {averageBP.systolic}/{averageBP.diastolic}
          </p>
          <p className="text-sm text-gray-600">mmHg</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Average Pulse</h3>
            <Activity className="h-6 w-6 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-blue-600">{getAveragePulse()}</p>
          <p className="text-sm text-gray-600">bpm</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Total Readings</h3>
            <Heart className="h-6 w-6 text-purple-600" />
          </div>
          <p className="text-3xl font-bold text-purple-600">{healthData.bloodPressure.length}</p>
          <p className="text-sm text-gray-600">measurements</p>
        </div>
      </div>

      {/* BP Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Systolic Pressure Trend</h3>
          <ProgressChart
            data={healthData.bloodPressure}
            dataKey="systolic"
            color="#EF4444"
            unit="mmHg"
          />
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Diastolic Pressure Trend</h3>
          <ProgressChart
            data={healthData.bloodPressure}
            dataKey="diastolic"
            color="#F97316"
            unit="mmHg"
          />
        </div>
      </div>

      {/* Recent Readings */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Readings</h3>
        {healthData.bloodPressure.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No blood pressure readings yet. Add your first reading above!</p>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {healthData.bloodPressure.slice().reverse().map((entry, index) => {
              const category = getBloodPressureCategory(entry.systolic, entry.diastolic);
              return (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-red-100 rounded-lg">
                        <Heart className="h-5 w-5 text-red-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">
                          {entry.systolic}/{entry.diastolic} mmHg
                          {entry.pulse && <span className="text-gray-600"> • {entry.pulse} bpm</span>}
                        </p>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className={`text-sm px-2 py-1 rounded-full ${category.bgColor} ${category.color} font-medium`}>
                            {category.category}
                          </span>
                          <span className="text-sm text-gray-600">
                            {new Date(entry.date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteEntry('bloodPressure', healthData.bloodPressure.length - 1 - index)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default BloodPressureTracker;