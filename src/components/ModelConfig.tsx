import React from 'react';
import { Settings, Play, RefreshCcw } from 'lucide-react';
import { ModelParams } from '../types';

interface ModelConfigProps {
  params: ModelParams;
  setParams: (params: ModelParams) => void;
  onPredict: () => void;
  onReset: () => void;
  isPredicting: boolean;
}

export const ModelConfig: React.FC<ModelConfigProps> = ({
  params,
  setParams,
  onPredict,
  onReset,
  isPredicting,
}) => {
  return (
    <div className="bg-white p-6 rounded-xl border border-theme-border shadow-sm h-full">
      <div className="flex items-center gap-3 mb-6">
        <Settings className="w-5 h-5 text-theme-text-label" />
        <h3 className="font-bold text-theme-text-main">Hyperparameters</h3>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-[10px] font-bold text-theme-text-label uppercase tracking-widest mb-2">
            Learning Rate ({params.learningRate})
          </label>
          <input
            type="range"
            min="0.001"
            max="0.1"
            step="0.001"
            value={params.learningRate}
            onChange={(e) => setParams({ ...params, learningRate: parseFloat(e.target.value) })}
            className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-theme-primary"
          />
        </div>

        <div>
          <label className="block text-[10px] font-bold text-theme-text-label uppercase tracking-widest mb-2">
            Training Epochs ({params.epochs})
          </label>
          <input
            type="range"
            min="10"
            max="500"
            step="10"
            value={params.epochs}
            onChange={(e) => setParams({ ...params, epochs: parseInt(e.target.value) })}
            className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-theme-primary"
          />
        </div>

        <div>
          <label className="block text-[10px] font-bold text-theme-text-label uppercase tracking-widest mb-2">
            Lookback Window
          </label>
          <select
            value={params.lookbackPeriod}
            onChange={(e) => setParams({ ...params, lookbackPeriod: parseInt(e.target.value) })}
            className="w-full p-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-theme-primary outline-none font-medium text-theme-text-main"
          >
            <option value={12}>12 Hours</option>
            <option value={24}>24 Hours</option>
            <option value={48}>48 Hours</option>
            <option value={72}>72 Hours</option>
          </select>
        </div>

        <div className="border-t border-slate-100 pt-6">
          <h4 className="text-[10px] font-bold text-theme-text-label uppercase tracking-widest mb-4">Environmental Inputs</h4>
          <div className="space-y-4">
            <div>
              <label className="flex justify-between text-[10px] font-bold text-theme-text-label uppercase mb-2">
                Rainfall Intensity <span>{params.rainfallIntensity} mm/hr</span>
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={params.rainfallIntensity}
                onChange={(e) => setParams({ ...params, rainfallIntensity: parseInt(e.target.value) })}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>
            <div>
              <label className="flex justify-between text-[10px] font-bold text-theme-text-label uppercase mb-2">
                Temperature <span>{params.temperature} °C</span>
              </label>
              <input
                type="range"
                min="-10"
                max="50"
                value={params.temperature}
                onChange={(e) => setParams({ ...params, temperature: parseInt(e.target.value) })}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
            </div>
            <div>
              <label className="flex justify-between text-[10px] font-bold text-theme-text-label uppercase mb-2">
                Humidity <span>{params.humidity} %</span>
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={params.humidity}
                onChange={(e) => setParams({ ...params, humidity: parseInt(e.target.value) })}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 space-y-3">
          <button
            onClick={onPredict}
            disabled={isPredicting}
            className="w-full flex items-center justify-center gap-2 py-3 bg-theme-primary hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-md shadow-blue-500/10 disabled:opacity-50"
          >
            <Play className="w-4 h-4 fill-current" />
            Execute Prediction
          </button>
          <button
            onClick={onReset}
            className="w-full flex items-center justify-center gap-2 py-3 bg-slate-50 hover:bg-slate-100 text-theme-text-muted rounded-xl font-bold transition-all border border-slate-100"
          >
            <RefreshCcw className="w-4 h-4" />
            Reset Simulation
          </button>
        </div>
      </div>
    </div>
  );
};
