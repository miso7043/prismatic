import React, { useState } from 'react';
import { calculateHSL, hslToHex, hslToString, getContrastColor } from '../utils/color';
import { Copy, Check } from 'lucide-react';
import { PaletteConfig } from '../types';

interface SwatchProps {
  index: number;
  config: PaletteConfig;
}

const Swatch: React.FC<SwatchProps> = ({ index, config }) => {
  const [copied, setCopied] = useState(false);

  // We calculate the JS values for the clipboard and text display
  const hsl = calculateHSL(config.hue, config.step, index, config.saturation, config.lightness);
  const colorHex = hslToHex(hsl);
  const colorString = hslToString(hsl);
  const contrastColor = getContrastColor(hsl.h, hsl.s, hsl.l);

  const handleCopy = () => {
    navigator.clipboard.writeText(colorHex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="group relative flex-1 h-full transition-all duration-300 ease-out hover:flex-[2] focus-within:flex-[2] flex flex-col justify-end items-center pb-12 cursor-pointer overflow-hidden"
      style={{
        // We use the CSS variable approach as requested in the prompt for the rendering engine
        // The background is driven by the parent's CSS variables, but we can also set it explicitly here
        // to ensure React updates align perfectly with the math logic.
        // However, to strictly follow the prompt's "CSS implementation" style:
        // we'll rely on the parent CSS variables for the color, but here we set the index.
        ['--i' as any]: index,
        background: `hsl(calc(var(--h) + var(--i) * var(--step)) var(--s) var(--l))`,
      }}
      onClick={handleCopy}
    >
      
      {/* Overlay info */}
      <div 
        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center gap-2 mb-8 transform translate-y-4 group-hover:translate-y-0"
        style={{ color: contrastColor }}
      >
        <span className="font-mono text-lg font-bold tracking-widest uppercase">{colorHex}</span>
        <span className="text-xs opacity-80 font-medium tracking-wide">{colorString}</span>
        
        <div 
            className="mt-2 flex items-center gap-1 text-xs px-3 py-1 rounded-full backdrop-blur-md bg-white/20 border border-white/30 font-semibold uppercase tracking-wider"
            style={{ color: contrastColor }}
        >
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            {copied ? 'Copied' : 'Copy'}
        </div>
      </div>

       {/* Index marker (optional, minimalistic) */}
       <div 
         className="absolute top-6 font-mono text-xs opacity-20 font-bold"
         style={{ color: contrastColor }}
       >
         {index.toString().padStart(2, '0')}
       </div>

    </div>
  );
};

export default Swatch;