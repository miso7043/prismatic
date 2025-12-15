import React from 'react';
import { PaletteConfig } from '../types';
import Swatch from './Swatch';

interface PaletteBoardProps {
  config: PaletteConfig;
}

const PaletteBoard: React.FC<PaletteBoardProps> = ({ config }) => {
  // Generate an array of size `config.count`
  const swatches = Array.from({ length: config.count }, (_, i) => i);

  return (
    <div 
      className="flex w-full h-screen overflow-hidden"
      style={{
        // These CSS variables drive the entire calculation in CSS, fulfilling the prompt's requirement
        ['--h' as any]: config.hue,
        ['--s' as any]: `${config.saturation}%`,
        ['--l' as any]: `${config.lightness}%`,
        ['--step' as any]: config.step,
        gap: '2px', // Slight gap for aesthetic separation, mimicking the 'gap: 5x' roughly
      }}
    >
      {swatches.map((i) => (
        <Swatch key={i} index={i} config={config} />
      ))}
    </div>
  );
};

export default PaletteBoard;