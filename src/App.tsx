/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { WaxSealEnvelope } from './components/WaxSealEnvelope';
import { InvitationContent } from './components/InvitationContent';
import { indianAudioEngine } from './utils/indianClassicalAudio';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';

export default function App() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  // Handle Envelope Open (User Gesture)
  const handleOpenEnvelope = () => {
    setIsEnvelopeOpen(true);
    // Start Indian Classical Flute & Sitar Synthesizer
    try {
      indianAudioEngine.start();
      setIsAudioPlaying(true);
    } catch (err) {
      console.warn('Audio autoplay blocked or failed:', err);
    }

    // Smooth scroll to top of revealed invitation
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleAudio = () => {
    const newState = indianAudioEngine.toggle();
    setIsAudioPlaying(newState);
  };

  const handleCloseEnvelope = () => {
    setIsEnvelopeOpen(false);
    // Optionally keep audio or pause
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      indianAudioEngine.stop();
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#140b0e] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(107,23,36,0.35),rgba(20,11,14,1))] text-[#2c1d1f] relative overflow-x-hidden selection:bg-[#c47a83]/30 selection:text-[#5b1523]">
      {/* Subtle Floating Petals / Gold Sparkle Ambience */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-40">
        <div className="absolute top-10 left-[15%] w-72 h-72 rounded-full bg-[#d4af37]/10 blur-3xl" />
        <div className="absolute bottom-20 right-[15%] w-96 h-96 rounded-full bg-[#8e283b]/15 blur-3xl" />
      </div>

      <main className="relative z-10 min-h-screen flex flex-col items-center justify-center p-3 sm:p-6 md:p-8">
        {!isEnvelopeOpen ? (
          /* Sealed Envelope View (Matching Viral Reel Landing) */
          <div className="w-full flex flex-col items-center justify-center my-auto py-6 animate-in fade-in duration-700">
            {/* Header branding note */}
            <div className="mb-4 text-center">
              <span className="inline-flex items-center gap-1.5 text-xs tracking-widest uppercase text-[#e6ca65] font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                Royal Wedding Invitation
                <Sparkles className="w-3.5 h-3.5" />
              </span>
              <h2 className="font-serif-luxury text-xl sm:text-2xl text-[#f7f0e6] mt-0.5 font-medium">
                Rahul Kumar &amp; Lakshmi Priya
              </h2>
            </div>

            {/* Interactive 3D Wax Seal Envelope */}
            <WaxSealEnvelope
              isOpen={isEnvelopeOpen}
              onOpen={handleOpenEnvelope}
            />

            <p className="text-[11px] tracking-wider text-[#a89382] mt-4 text-center">
              Tap the wax seal to unseal the invitation &amp; play music
            </p>
          </div>
        ) : (
          /* Unfolded Invitation View */
          <div className="w-full py-2 sm:py-6">
            <InvitationContent
              onCloseEnvelope={handleCloseEnvelope}
              isAudioPlaying={isAudioPlaying}
              onToggleAudio={handleToggleAudio}
            />
          </div>
        )}
      </main>

      {/* Floating Bottom-Right Audio Pill (as in the video reel) */}
      {isEnvelopeOpen && (
        <aside 
          aria-label="Background music controls"
          className="fixed bottom-5 right-5 z-40 animate-in fade-in slide-in-from-bottom-4 duration-500"
        >
          <button
            type="button"
            onClick={handleToggleAudio}
            aria-label={isAudioPlaying ? 'Pause Indian classical music' : 'Play Indian classical music'}
            className="group flex items-center gap-2.5 p-3 rounded-full bg-[#59101c]/90 text-[#f7e6a4] hover:bg-[#6b1724] border border-[#d4af37]/60 shadow-2xl backdrop-blur-md transition-all active:scale-95 cursor-pointer"
            style={{
              boxShadow: '0 8px 25px rgba(20, 2, 6, 0.6), 0 0 15px rgba(212, 175, 55, 0.3)',
            }}
          >
            {isAudioPlaying ? (
              <>
                <Volume2 className="w-5 h-5 text-[#e6ca65] animate-pulse" />
                {/* 3 Equalizer lines */}
                <div className="flex items-end gap-0.5 h-3.5 pr-1">
                  <span className="w-0.5 h-2.5 bg-[#f7e6a4] animate-[bounce_0.7s_infinite]" />
                  <span className="w-0.5 h-3.5 bg-[#e6ca65] animate-[bounce_1.0s_infinite]" />
                  <span className="w-0.5 h-2 bg-[#f7e6a4] animate-[bounce_0.85s_infinite]" />
                </div>
              </>
            ) : (
              <VolumeX className="w-5 h-5 text-[#d4c3ae]" />
            )}
          </button>
        </aside>
      )}
    </div>
  );
}
