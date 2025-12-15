import React, { useState, useCallback } from 'react';
import PaletteBoard from './components/PaletteBoard';
import Controls from './components/Controls';
import { PaletteConfig } from './types';

// Default values from the user's snippet
const DEFAULT_CONFIG: PaletteConfig = {
  hue: 0,
  saturation: 50,
  lightness: 50,
  step: 500, // As requested
  count: 8,  // As implied by the swatch list 0-7
};

function App() {
  const [config, setConfig] = useState<PaletteConfig>(DEFAULT_CONFIG);

  const handleRandomize = useCallback(() => {
    setConfig({
      hue: Math.floor(Math.random() * 360),
      saturation: Math.floor(Math.random() * 60) + 40, // Avoid too dull
      lightness: Math.floor(Math.random() * 60) + 20,  // Avoid too dark/bright
      step: Math.floor(Math.random() * 50) * 10,       // Steps in multiples of 10 usually look better
      count: config.count,
    });
  }, [config.count]);

  return (
    <main className="relative w-full h-screen bg-neutral-900">
      <PaletteBoard config={config} />
      <Controls 
        config={config} 
        setConfig={setConfig} 
        onRandomize={handleRandomize} 
      />
      
      {/* Title / Branding Overlay */}
      <div className="fixed top-6 left-6 pointer-events-none z-40 mix-blend-difference text-white">
        <h1 className="text-3xl font-black tracking-tighter uppercase">Prismatic</h1>
        <p className="text-sm font-mono opacity-80">CSS HSL Algorithm Visualizer</p>
      </div>
    </main>
  );
}

export default App;