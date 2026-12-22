import React, { useState } from 'react';
import { Sparkles, Heart } from 'lucide-react';

interface WaxSealEnvelopeProps {
  onOpen: () => void;
  isOpen: boolean;
}

export const WaxSealEnvelope: React.FC<WaxSealEnvelopeProps> = ({ onOpen, isOpen }) => {
  const [isOpening, setIsOpening] = useState(false);
  const [sealCracked, setSealCracked] = useState(false);

  const handleOpenEnvelope = () => {
    if (isOpen || isOpening) return;
    setIsOpening(true);
    setSealCracked(true);

    // Sequence: Wax pops, flap unfolds, card emerges
    setTimeout(() => {
      onOpen();
    }, 1100);
  };

  return (
    <div className="relative w-full max-w-md mx-auto aspect-[3/4.2] flex items-center justify-center p-3 select-none">
      {/* Soft romantic ambient background glow */}
      <div className="absolute inset-0 bg-radial from-[#d4af37]/20 via-[#6b1724]/10 to-transparent blur-2xl -z-10 pointer-events-none" />

      {/* Outer Envelope Wrapper */}
      <div 
        onClick={handleOpenEnvelope}
        className={`relative w-full h-full rounded-2xl shadow-2xl cursor-pointer transition-all duration-1000 transform ${
          isOpening || isOpen ? 'scale-95 opacity-0 pointer-events-none translate-y-24' : 'hover:scale-[1.01]'
        }`}
        style={{
          boxShadow: '0 25px 60px -15px rgba(27, 10, 14, 0.45), 0 0 40px rgba(212, 175, 55, 0.25)',
        }}
      >
        {/* Envelope Body Paper Texture & Embossed Damask Patterns */}
        <div className="relative w-full h-full rounded-2xl overflow-hidden bg-gradient-to-b from-[#fcf9f2] via-[#f7f2e7] to-[#ebdcc8] border border-[#d4af37]/40 shadow-inner">
          {/* Subtle Damask / Floral Indian Arch Watermark Outline */}
          <div 
            className="absolute inset-0 opacity-[0.07] pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle at center, #8a4b53 1px, transparent 1px), radial-gradient(circle at 100% 100%, #d4af37 2px, transparent 2px)`,
              backgroundSize: '24px 24px, 48px 48px',
            }}
          />

          {/* Golden Border Inset Filigree */}
          <div className="absolute inset-4 rounded-xl border border-[#d4af37]/50 pointer-events-none">
            {/* Corner Filigree Flourishes */}
            <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-[#b8860b]" />
            <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-[#b8860b]" />
            <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-[#b8860b]" />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-[#b8860b]" />
          </div>

          {/* Auspicious Vedic Shloka Header on Envelope Top */}
          <div className="absolute top-8 inset-x-0 text-center pointer-events-none">
            <span className="text-[#8e283b] text-xs font-semibold tracking-widest uppercase">
              ॥ श्री गणेशाय नमः ॥
            </span>
            <div className="mt-1 flex items-center justify-center gap-2 text-[#b8860b] text-[10px] tracking-wider uppercase font-medium">
              <span>Wedding Invitation</span>
              <span>·</span>
              <span>Hyderabad</span>
            </div>
          </div>

          {/* Envelope Diagonal Fold SVG Geometric Overlays */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 560" preserveAspectRatio="none">
            <defs>
              <linearGradient id="flapGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fffcf5" />
                <stop offset="100%" stopColor="#ede1cc" />
              </linearGradient>
              <filter id="flapShadow" x="-10%" y="-10%" width="120%" height="140%">
                <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#381017" floodOpacity="0.22" />
              </filter>
            </defs>

            {/* Left and Right Side Fold Wings */}
            <path d="M 0 0 L 170 280 L 0 560 Z" fill="#f5ede0" opacity="0.8" />
            <path d="M 400 0 L 230 280 L 400 560 Z" fill="#efe5d4" opacity="0.8" />

            {/* Bottom Flap */}
            <path d="M 0 560 L 200 310 L 400 560 Z" fill="#f8f1e4" filter="url(#flapShadow)" />

            {/* Top Triangular Envelope Flap */}
            <g className={`transition-transform duration-1000 origin-top ${isOpening ? '-scale-y-100 opacity-80' : ''}`}>
              <path 
                d="M 0 0 L 200 270 L 400 0 Z" 
                fill="url(#flapGrad)" 
                stroke="#d4af37" 
                strokeWidth="0.75"
                filter="url(#flapShadow)" 
              />
              {/* Delicate Gold Thread along flap edge */}
              <path d="M 10 0 L 200 258 L 390 0" stroke="#c99738" strokeWidth="0.8" strokeDasharray="3 2" fill="none" opacity="0.8" />
            </g>
          </svg>

          {/* Couple's Monogram Crest Preview inside Envelope (Pops as flap folds) */}
          <div className="absolute top-[38%] inset-x-0 text-center pointer-events-none">
            <p className="font-script-calligraphy text-2xl text-[#8e283b]/60">
              Rahul & Lakshmi Priya
            </p>
          </div>

          {/* Golden Cord & Hanging Pearl Strings */}
          <div className="absolute top-[48%] inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent shadow-sm pointer-events-none" />

          {/* Centered Luxury 3D Wax Seal Button */}
          <div className="absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-20">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleOpenEnvelope();
              }}
              aria-label="Open Wedding Invitation"
              className={`group relative w-24 h-24 rounded-full flex items-center justify-center transition-all duration-500 cursor-pointer ${
                sealCracked ? 'scale-110 rotate-12 opacity-90' : 'animate-seal-pulse hover:scale-105 active:scale-95'
              }`}
              style={{
                background: 'radial-gradient(circle at 35% 30%, #a52a3a 0%, #6b1724 55%, #3d0c14 100%)',
                boxShadow: '0 12px 28px rgba(35, 6, 12, 0.6), inset 0 3px 6px rgba(255, 215, 0, 0.45), inset 0 -4px 8px rgba(0, 0, 0, 0.5)',
              }}
            >
              {/* Gold Filigree Ring on Wax */}
              <div className="absolute inset-1.5 rounded-full border border-[#e6ca65]/60 pointer-events-none" />
              <div className="absolute inset-2.5 rounded-full border border-[#b8860b]/40 border-dashed pointer-events-none" />

              {/* Embossed Monogram "R & L" */}
              <div className="relative text-center select-none">
                <span 
                  className="font-script-calligraphy text-3xl font-bold tracking-tight text-[#fcedc2] drop-shadow-[0_2px_3px_rgba(0,0,0,0.8)]"
                  style={{
                    textShadow: '0 1px 2px #ffe699, 0 -1px 1px #220207, 1px 2px 4px rgba(0,0,0,0.7)',
                  }}
                >
                  R & L
                </span>
                <div className="flex items-center justify-center gap-1 -mt-1 text-[#e6ca65] opacity-80">
                  <Heart className="w-2.5 h-2.5 fill-current" />
                </div>
              </div>

              {/* Wax drip organic imperfections */}
              <div className="absolute -bottom-1 -right-0.5 w-4 h-4 bg-[#6b1724] rounded-full blur-[0.4px] pointer-events-none" />
              <div className="absolute -top-1 -left-0.5 w-3.5 h-3.5 bg-[#781827] rounded-full blur-[0.4px] pointer-events-none" />
              <div className="absolute -left-1.5 top-1/2 w-3 h-3 bg-[#59101c] rounded-full blur-[0.4px] pointer-events-none" />
            </button>

            {/* TAP TO OPEN Prompt */}
            <div className="mt-8 text-center animate-bounce">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#3d0c14]/85 text-[#f3e5ab] text-xs font-semibold tracking-widest uppercase border border-[#d4af37]/40 shadow-lg">
                <Sparkles className="w-3.5 h-3.5 text-[#e6ca65]" />
                Tap To Open
              </span>
            </div>
          </div>

          {/* Lower Family Greeting Label */}
          <div className="absolute bottom-6 inset-x-0 text-center px-4 pointer-events-none">
            <p className="font-serif-luxury italic text-sm text-[#735848]">
              Together with their families
            </p>
            <p className="font-display-regal text-xs font-semibold tracking-wider text-[#57131e] mt-0.5 uppercase">
              Rahul Kumar & Lakshmi Priya
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
