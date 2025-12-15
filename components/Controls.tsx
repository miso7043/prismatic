import React from 'react';
import { PaletteConfig } from '../types';
import { Settings2, RefreshCcw, Copy } from 'lucide-react';

interface ControlsProps {
  config: PaletteConfig;
  setConfig: React.Dispatch<React.SetStateAction<PaletteConfig>>;
  onRandomize: () => void;
}

const Controls: React.FC<ControlsProps> = ({ config, setConfig, onRandomize }) => {
  
  const handleChange = (key: keyof PaletteConfig, value: number) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 w-full max-w-sm">
      <div className="backdrop-blur-xl bg-white/80 border border-white/40 shadow-2xl rounded-3xl p-6 transition-all duration-300 hover:bg-white/90 ring-1 ring-black/5">
        
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 text-slate-800">
            <Settings2 className="w-5 h-5" />
            <h2 className="font-bold text-lg tracking-tight">Configuration</h2>
          </div>
          <button 
            onClick={onRandomize}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-500 hover:text-indigo-600 transition-colors"
            title="Randomize"
          >
            <RefreshCcw className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-5">
          {/* Hue Control */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
              <label htmlFor="hue">Base Hue (--h)</label>
              <span>{config.hue}°</span>
            </div>
            <input
              id="hue"
              type="range"
              min="0"
              max="360"
              value={config.hue}
              onChange={(e) => handleChange('hue', Number(e.target.value))}
              className="w-full text-indigo-500"
            />
            <div className="h-1.5 w-full rounded-full mt-1 bg-gradient-to-r from-red-500 via-green-500 to-blue-500 opacity-50" />
          </div>

          {/* Saturation Control */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
              <label htmlFor="saturation">Saturation (--s)</label>
              <span>{config.saturation}%</span>
            </div>
            <input
              id="saturation"
              type="range"
              min="0"
              max="100"
              value={config.saturation}
              onChange={(e) => handleChange('saturation', Number(e.target.value))}
              className="w-full text-pink-500"
            />
          </div>

          {/* Lightness Control */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
              <label htmlFor="lightness">Lightness (--l)</label>
              <span>{config.lightness}%</span>
            </div>
            <input
              id="lightness"
              type="range"
              min="0"
              max="100"
              value={config.lightness}
              onChange={(e) => handleChange('lightness', Number(e.target.value))}
              className="w-full text-slate-800"
            />
          </div>

          {/* Step Control */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
              <label htmlFor="step">Step (--step)</label>
              <span>{config.step}</span>
            </div>
            <input
              id="step"
              type="range"
              min="0"
              max="720"
              value={config.step}
              onChange={(e) => handleChange('step', Number(e.target.value))}
              className="w-full text-emerald-500"
            />
             <p className="text-[10px] text-slate-400 leading-tight">
                Controls the hue rotation increment per swatch.
             </p>
          </div>

           {/* Count Control */}
           <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
              <label htmlFor="count">Count</label>
              <span>{config.count}</span>
            </div>
            <input
              id="count"
              type="range"
              min="2"
              max="50"
              value={config.count}
              onChange={(e) => handleChange('count', Number(e.target.value))}
              className="w-full text-orange-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Controls;