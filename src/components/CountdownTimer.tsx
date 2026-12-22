import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingDetails';

export const CountdownTimer: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    isPast: boolean;
  }>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: false,
  });

  useEffect(() => {
    const calculateTime = () => {
      const targetTime = new Date(WEDDING_DETAILS.date.targetIso).getTime();
      const now = new Date().getTime();
      const diff = targetTime - now;

      if (diff <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isPast: true,
        });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isPast: false });
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatUnit = (num: number) => String(num).padStart(2, '0');

  return (
    <div className="w-full py-8 text-center border-y border-[#d4af37]/30 bg-gradient-to-r from-transparent via-[#fcf8f2] to-transparent">
      <div className="flex items-center justify-center gap-2 mb-2 text-[#8e283b]">
        <Clock className="w-4 h-4 text-[#d4af37]" />
        <h3 className="font-script-calligraphy text-2xl md:text-3xl text-[#6b1724]">
          The Celebration Begins In
        </h3>
      </div>
      <p className="text-xs uppercase tracking-widest text-[#8a7263] font-medium mb-5">
        Sunday, 22 November 2026 · 10:30 AM IST
      </p>

      {/* Countdown Values Grid */}
      <div className="flex items-center justify-center gap-2 sm:gap-4 max-w-sm mx-auto px-4">
        {/* Days */}
        <div className="flex-1 py-3 px-2 rounded-xl bg-white/70 backdrop-blur-sm border border-[#d4af37]/40 shadow-sm">
          <span className="block font-serif-luxury text-2xl sm:text-3xl font-bold text-[#59101c] tabular-nums">
            {timeLeft.days}
          </span>
          <span className="block text-[10px] sm:text-xs uppercase tracking-wider text-[#8a7263] font-medium mt-0.5">
            Days
          </span>
        </div>

        <span className="text-[#d4af37] text-xl font-serif-luxury font-bold">:</span>

        {/* Hours */}
        <div className="flex-1 py-3 px-2 rounded-xl bg-white/70 backdrop-blur-sm border border-[#d4af37]/40 shadow-sm">
          <span className="block font-serif-luxury text-2xl sm:text-3xl font-bold text-[#59101c] tabular-nums">
            {formatUnit(timeLeft.hours)}
          </span>
          <span className="block text-[10px] sm:text-xs uppercase tracking-wider text-[#8a7263] font-medium mt-0.5">
            Hours
          </span>
        </div>

        <span className="text-[#d4af37] text-xl font-serif-luxury font-bold">:</span>

        {/* Minutes */}
        <div className="flex-1 py-3 px-2 rounded-xl bg-white/70 backdrop-blur-sm border border-[#d4af37]/40 shadow-sm">
          <span className="block font-serif-luxury text-2xl sm:text-3xl font-bold text-[#59101c] tabular-nums">
            {formatUnit(timeLeft.minutes)}
          </span>
          <span className="block text-[10px] sm:text-xs uppercase tracking-wider text-[#8a7263] font-medium mt-0.5">
            Minutes
          </span>
        </div>

        <span className="text-[#d4af37] text-xl font-serif-luxury font-bold">:</span>

        {/* Seconds */}
        <div className="flex-1 py-3 px-2 rounded-xl bg-white/70 backdrop-blur-sm border border-[#d4af37]/40 shadow-sm">
          <span className="block font-serif-luxury text-2xl sm:text-3xl font-bold text-[#b8860b] tabular-nums">
            {formatUnit(timeLeft.seconds)}
          </span>
          <span className="block text-[10px] sm:text-xs uppercase tracking-wider text-[#8a7263] font-medium mt-0.5">
            Seconds
          </span>
        </div>
      </div>
    </div>
  );
};
