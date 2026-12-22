import React, { useState } from 'react';
import { 
  MapPin, 
  Calendar as CalendarIcon, 
  ExternalLink, 
  Sparkles, 
  Heart, 
  Share2, 
  Download, 
  ChevronDown,
  Volume2,
  VolumeX,
  RotateCcw,
  CheckCircle2
} from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingDetails';
import { CountdownTimer } from './CountdownTimer';
import { RsvpSlotModal } from './RsvpSlotModal';
import { getGoogleCalendarUrl, downloadIcsFile } from '../utils/calendarHelper';

// Asset paths
import archImage from '../assets/images/wedding_arch_palace_1791686270424.jpg';
import mandapCoupleImage from '../assets/images/royal_mandap_couple_1791686283688.jpg';
import venueImage from '../assets/images/convention_hall_venue_1791686293954.jpg';

interface InvitationContentProps {
  onCloseEnvelope: () => void;
  isAudioPlaying: boolean;
  onToggleAudio: () => void;
}

export const InvitationContent: React.FC<InvitationContentProps> = ({
  onCloseEnvelope,
  isAudioPlaying,
  onToggleAudio,
}) => {
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);
  const [showShareToast, setShowShareToast] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Wedding Invitation | Rahul Kumar & Lakshmi Priya',
          text: 'You are cordially invited to celebrate the wedding of Rahul Kumar & Lakshmi Priya on Sunday, 22 November 2026 at Sri Lakshmi Convention Hall, Hyderabad.',
          url: window.location.href,
        });
      } catch {
        // User cancelled share
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      setShowShareToast(true);
      setTimeout(() => setShowShareToast(false), 3000);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto rounded-3xl overflow-hidden bg-[#faf7f2] border border-[#d4af37]/40 shadow-2xl transition-all duration-700 animate-in fade-in slide-in-from-bottom-8">
      {/* Floating Audio & Utility Bar */}
      <div className="sticky top-0 z-40 px-4 py-2.5 bg-[#faf7f2]/90 backdrop-blur-md border-b border-[#d4af37]/30 flex items-center justify-between text-xs">
        <button
          onClick={onCloseEnvelope}
          type="button"
          aria-label="Re-seal Envelope"
          className="flex items-center gap-1.5 text-[#8a7263] hover:text-[#59101c] font-medium transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Envelope View</span>
        </button>

        <div className="flex items-center gap-3">
          {/* Audio controller toggle pill */}
          <button
            onClick={onToggleAudio}
            type="button"
            aria-label={isAudioPlaying ? 'Mute Shehnai & Sitar Music' : 'Play Shehnai & Sitar Music'}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#59101c]/10 text-[#59101c] hover:bg-[#59101c]/15 transition-all cursor-pointer font-medium"
          >
            {isAudioPlaying ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#8e283b] animate-pulse" />
                <span className="hidden sm:inline">Playing Classical Raag</span>
                <span className="sm:hidden">Music On</span>
                {/* Visualizer bars */}
                <div className="flex items-end gap-0.5 h-3">
                  <span className="w-0.5 h-2 bg-[#8e283b] animate-[bounce_0.8s_infinite]" />
                  <span className="w-0.5 h-3 bg-[#d4af37] animate-[bounce_1.1s_infinite]" />
                  <span className="w-0.5 h-1.5 bg-[#8e283b] animate-[bounce_0.6s_infinite]" />
                </div>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-[#8a7263]" />
                <span>Play Music</span>
              </>
            )}
          </button>

          {/* Share Invitation */}
          <button
            onClick={handleShare}
            type="button"
            aria-label="Share invitation"
            className="p-1.5 text-[#8a7263] hover:text-[#59101c] rounded-full transition-colors cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Share Toast */}
      {showShareToast && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-xl bg-[#59101c] text-[#f7e6a4] text-xs font-semibold shadow-xl flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4 text-[#e6ca65]" />
          <span>Invitation link copied to clipboard!</span>
        </div>
      )}

      {/* SECTION 1: HERO ARCH & ROYAL MONOGRAM */}
      <div className="relative w-full aspect-[3/3.8] overflow-hidden text-center flex flex-col justify-between p-6 sm:p-8">
        {/* Arch Image Backdrop with measured contrast scrim */}
        <img
          src={archImage}
          alt="Royal Wedding Arch"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#fcfaf7]/90 via-[#fcfaf7]/75 to-[#faf7f2] pointer-events-none" />

        {/* Top Auspicious Invocation */}
        <div className="relative z-10 pt-2 animate-in fade-in duration-700">
          <div className="flex items-center justify-center gap-2 text-[#8e283b] mb-1">
            <span className="text-sm font-semibold tracking-widest">
              ॥ श्री गणेशाय नमः ॥
            </span>
          </div>
          <span className="text-[11px] uppercase tracking-widest text-[#8a7263] font-medium">
            ॥ ॐ श्री महालक्ष्म्यै नमः ॥
          </span>
        </div>

        {/* Monogram Crest & Wedding Date */}
        <div className="relative z-10 my-auto py-2">
          {/* Royal Circular Monogram Badge */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full mx-auto mb-3 flex items-center justify-center border-2 border-[#d4af37] bg-white/70 backdrop-blur-md shadow-md">
            <span className="font-script-calligraphy text-2xl sm:text-3xl text-[#59101c] font-bold">
              R & L
            </span>
          </div>

          <p className="font-serif-luxury uppercase tracking-widest text-xs text-[#8a7263] mb-1 font-semibold">
            Wedding Celebration
          </p>
          <p className="font-display-regal text-sm sm:text-base font-bold text-[#b8860b] tracking-wider mb-3">
            {WEDDING_DETAILS.date.dateNumber} · {WEDDING_DETAILS.date.month} · {WEDDING_DETAILS.date.year}
          </p>

          {/* Couple Names in Regal Typography */}
          <h1 className="font-script-calligraphy text-4xl sm:text-5xl md:text-6xl text-[#59101c] font-normal tracking-wide drop-shadow-sm leading-tight">
            Rahul
          </h1>
          <div className="flex items-center justify-center gap-3 my-1">
            <div className="h-px w-10 bg-[#d4af37]/60" />
            <span className="font-serif-luxury italic text-xl sm:text-2xl text-[#b8860b]">
              &
            </span>
            <div className="h-px w-10 bg-[#d4af37]/60" />
          </div>
          <h1 className="font-script-calligraphy text-4xl sm:text-5xl md:text-6xl text-[#59101c] font-normal tracking-wide drop-shadow-sm leading-tight">
            Lakshmi Priya
          </h1>

          <p className="font-serif-luxury italic text-sm text-[#735848] mt-2">
            Hyderabad, Telangana
          </p>
        </div>

        {/* Scroll Down Cue */}
        <div className="relative z-10 pb-1 flex flex-col items-center animate-bounce">
          <span className="text-[11px] uppercase tracking-widest text-[#8a7263] font-medium">
            Scroll Down
          </span>
          <ChevronDown className="w-4 h-4 text-[#b8860b] mt-0.5" />
        </div>
      </div>

      {/* SECTION 2: SACRED VOWS & PARENTAL BLESSINGS */}
      <div className="px-6 sm:px-8 py-10 text-center relative overflow-hidden bg-gradient-to-b from-[#faf7f2] via-[#f7f2ea] to-[#faf7f2]">
        <div className="max-w-md mx-auto space-y-6">
          <div className="flex items-center justify-center gap-2 text-[#b8860b]">
            <Sparkles className="w-4 h-4" />
            <span className="text-xs font-semibold uppercase tracking-widest">
              With Elder Blessings
            </span>
            <Sparkles className="w-4 h-4" />
          </div>

          <blockquote className="font-serif-luxury italic text-lg sm:text-xl text-[#4a101b] leading-relaxed">
            “Two souls destined to meet, two hearts united by love, blessed by family and timeless traditions.”
          </blockquote>

          <p className="text-xs sm:text-sm text-[#735848] leading-relaxed">
            With the divine grace of God and the heartfelt blessings of our beloved parents and elders, 
            we cordially invite you and your family to grace the wedding celebration of our beloved children.
          </p>

          {/* Families Card Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center pt-2">
            {/* Groom Side */}
            <div className="p-4 rounded-2xl bg-white/70 border border-[#d4af37]/40 shadow-sm">
              <span className="text-[10px] uppercase tracking-widest text-[#8a7263] font-bold block mb-1">
                Groom
              </span>
              <h3 className="font-serif-luxury text-xl font-bold text-[#59101c]">
                {WEDDING_DETAILS.groom.name}
              </h3>
              <p className="text-xs text-[#735848] mt-1">
                Son of
              </p>
              <p className="text-xs font-semibold text-[#3d1a1e] mt-0.5">
                {WEDDING_DETAILS.groom.fatherName}
              </p>
              <p className="text-xs font-semibold text-[#3d1a1e]">
                &amp; {WEDDING_DETAILS.groom.motherName}
              </p>
            </div>

            {/* Bride Side */}
            <div className="p-4 rounded-2xl bg-white/70 border border-[#d4af37]/40 shadow-sm">
              <span className="text-[10px] uppercase tracking-widest text-[#8a7263] font-bold block mb-1">
                Bride
              </span>
              <h3 className="font-serif-luxury text-xl font-bold text-[#59101c]">
                {WEDDING_DETAILS.bride.name}
              </h3>
              <p className="text-xs text-[#735848] mt-1">
                Daughter of
              </p>
              <p className="text-xs font-semibold text-[#3d1a1e] mt-0.5">
                {WEDDING_DETAILS.bride.fatherName}
              </p>
              <p className="text-xs font-semibold text-[#3d1a1e]">
                &amp; {WEDDING_DETAILS.bride.motherName}
              </p>
            </div>
          </div>

          {/* Royal Couple Mandap Photograph */}
          <div className="relative mt-6 rounded-2xl overflow-hidden border border-[#d4af37]/50 shadow-lg">
            <img 
              src={mandapCoupleImage} 
              alt="Rahul Kumar and Lakshmi Priya at Wedding Mandap"
              referrerPolicy="no-referrer"
              className="w-full aspect-[4/3] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-4">
              <p className="font-serif-luxury italic text-sm text-[#fcedc2] drop-shadow-md text-left">
                Embarking on the sacred journey of eternal togetherness · 22 November 2026
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: LIVE COUNTDOWN */}
      <CountdownTimer />

      {/* SECTION 4: AUSPICIOUS SCHEDULE OF EVENTS (TIMELINE) */}
      <div className="px-6 sm:px-8 py-10 bg-[#faf7f2]">
        <div className="text-center max-w-sm mx-auto mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#b8860b]">
            Wedding Day Itinerary
          </span>
          <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#59101c] mt-1">
            Schedule of Events
          </h2>
          <p className="text-xs text-[#8a7263] mt-1">
            Sunday, 22 November 2026
          </p>
        </div>

        {/* Timeline List */}
        <div className="relative max-w-md mx-auto pl-4 sm:pl-6 space-y-8 before:absolute before:left-[19px] sm:before:left-[27px] before:top-3 before:bottom-3 before:w-0.5 before:bg-[#d4af37]/40">
          {WEDDING_DETAILS.timeline.map((event, index) => (
            <div key={index} className="relative flex items-start gap-4 sm:gap-6 group">
              {/* Timeline Dot / Rose Marker */}
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#59101c] text-[#f7e6a4] border-2 border-[#d4af37] flex items-center justify-center shrink-0 z-10 shadow-md group-hover:scale-110 transition-transform">
                <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" />
              </div>

              {/* Event Details Card */}
              <div className="flex-1 p-4 rounded-xl bg-white/80 border border-[#d4af37]/30 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between flex-wrap gap-1 mb-1">
                  <span className="font-serif-luxury text-lg font-bold text-[#59101c]">
                    {event.title}
                  </span>
                  <span className="font-display-regal text-xs font-bold text-[#b8860b] tabular-nums bg-[#faf5eb] px-2.5 py-0.5 rounded-full border border-[#d4af37]/40">
                    {event.time}
                  </span>
                </div>
                <p className="text-xs font-medium text-[#735848] mb-1">
                  {event.subtitle}
                </p>
                <p className="text-xs text-[#8a7263] leading-relaxed">
                  {event.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 5: VENUE & GOOGLE MAPS */}
      <div className="px-6 sm:px-8 py-10 bg-gradient-to-b from-[#faf7f2] via-[#f5ede0] to-[#faf7f2] border-t border-[#d4af37]/30">
        <div className="text-center max-w-sm mx-auto mb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#b8860b]">
            Wedding Venue
          </span>
          <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#59101c] mt-1">
            {WEDDING_DETAILS.venue.name}
          </h2>
          <p className="text-xs text-[#735848] mt-1 flex items-center justify-center gap-1 font-medium">
            <MapPin className="w-3.5 h-3.5 text-[#8e283b]" />
            {WEDDING_DETAILS.venue.location}
          </p>
        </div>

        {/* Venue Photo & Details */}
        <div className="max-w-md mx-auto rounded-2xl overflow-hidden border border-[#d4af37]/50 bg-white/80 shadow-lg">
          <div className="relative">
            <img
              src={venueImage}
              alt="Sri Lakshmi Convention Hall Hyderabad"
              referrerPolicy="no-referrer"
              className="w-full aspect-[16/9] object-cover"
            />
            <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#59101c]/90 text-[#f7e6a4] text-[11px] font-semibold backdrop-blur-sm border border-[#d4af37]/40">
              Hyderabad, Telangana
            </div>
          </div>

          <div className="p-4 sm:p-5 space-y-3.5">
            <p className="text-xs text-[#594237] leading-relaxed">
              {WEDDING_DETAILS.venue.fullAddress}
            </p>

            {/* Direct Google Maps & Calendar Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <a
                href={WEDDING_DETAILS.venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-3.5 rounded-xl bg-[#59101c] text-[#f7e6a4] text-xs font-semibold flex items-center justify-center gap-2 hover:bg-[#460b15] shadow-md transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#e6ca65]" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3 text-[#f7e6a4]/70" />
              </a>

              <a
                href={getGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-3.5 rounded-xl bg-white border border-[#d4af37] text-[#59101c] text-xs font-semibold flex items-center justify-center gap-2 hover:bg-[#faf5eb] transition-colors"
              >
                <CalendarIcon className="w-4 h-4 text-[#b8860b]" />
                <span>Add to Calendar</span>
              </a>
            </div>

            {/* iCal download helper */}
            <div className="text-center pt-1">
              <button
                type="button"
                onClick={downloadIcsFile}
                className="text-[11px] text-[#8a7263] hover:text-[#59101c] inline-flex items-center gap-1 underline transition-colors cursor-pointer"
              >
                <Download className="w-3 h-3" />
                Download Apple / Outlook iCal (.ics)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 6: DRESS CODE & GIFT PREFERENCE */}
      <div className="px-6 sm:px-8 py-8 bg-[#faf7f2] grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
        {/* Dress Code */}
        <div className="p-4 rounded-xl bg-white/70 border border-[#d4af37]/30 shadow-sm text-center">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#b8860b] block mb-1">
            Dress Code
          </span>
          <h4 className="font-serif-luxury text-base font-bold text-[#59101c] mb-1">
            {WEDDING_DETAILS.dressCode.attire}
          </h4>
          <p className="text-xs text-[#735848] leading-snug">
            {WEDDING_DETAILS.dressCode.description}
          </p>
        </div>

        {/* Gift Preference */}
        <div className="p-4 rounded-xl bg-white/70 border border-[#d4af37]/30 shadow-sm text-center">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#b8860b] block mb-1">
            Gift Preference
          </span>
          <h4 className="font-serif-luxury text-base font-bold text-[#59101c] mb-1">
            Blessings Only
          </h4>
          <p className="text-xs text-[#735848] leading-snug">
            {WEDDING_DETAILS.giftPreference.message}
          </p>
        </div>
      </div>

      {/* SECTION 7: CONFIRM YOUR ATTENDANCE / SLOT BOOKING (RSVP) */}
      <div className="px-6 sm:px-8 py-12 bg-gradient-to-b from-[#faf7f2] to-[#f4ede0] text-center border-t border-[#d4af37]/40">
        <div className="max-w-sm mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-[#8e283b]">
            Guest Slot Booking
          </span>
          <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#59101c] mt-1">
            Confirm Your Attendance
          </h2>
          <p className="text-xs text-[#735848] mt-2 leading-relaxed">
            To help us prepare for a joyous and gracious celebration, kindly reserve your attendance slot.
          </p>

          {/* Luxury 3D RSVP Seal Button (Recreating the reel video RSVP button) */}
          <div className="mt-6 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setIsRsvpOpen(true)}
              className="group relative w-24 h-24 sm:w-28 sm:h-28 rounded-full flex flex-col items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shadow-xl"
              style={{
                background: 'radial-gradient(circle at 35% 30%, #a52a3a 0%, #6b1724 55%, #3d0c14 100%)',
                boxShadow: '0 14px 30px rgba(35, 6, 12, 0.5), inset 0 3px 6px rgba(255, 215, 0, 0.4), inset 0 -4px 8px rgba(0, 0, 0, 0.5)',
              }}
            >
              {/* Gold borders */}
              <div className="absolute inset-2 rounded-full border border-[#e6ca65]/60 pointer-events-none" />
              <div className="absolute inset-3 rounded-full border border-[#b8860b]/40 border-dashed pointer-events-none" />

              <span className="font-display-regal text-base sm:text-lg font-extrabold tracking-widest text-[#fcedc2] drop-shadow-md">
                RSVP
              </span>
              <span className="text-[9px] uppercase tracking-wider text-[#e6ca65] mt-0.5">
                Book Slot
              </span>
            </button>

            <span className="text-xs uppercase tracking-widest text-[#8a7263] font-semibold mt-3">
              Click to Open Form
            </span>
          </div>

          <p className="text-[11px] text-[#8a7263] mt-4">
            Responses are routed to <span className="font-medium text-[#59101c]">{WEDDING_DETAILS.rsvp.destinationEmail}</span>
          </p>
        </div>
      </div>

      {/* SECTION 8: WARM FOOTER */}
      <footer className="px-6 py-10 bg-[#240a0e] text-[#e8dac7] text-center">
        <div className="max-w-md mx-auto space-y-4">
          <p className="font-script-calligraphy text-3xl sm:text-4xl text-[#f7e6a4]">
            Hope to see you there!
          </p>

          <p className="font-serif-luxury text-sm italic text-[#d4c3ae]">
            With warm regards, prayers, and heartfelt affection
          </p>

          <div className="pt-2 text-xs text-[#b8a28e] space-y-1">
            <p className="font-display-regal font-semibold uppercase tracking-wider text-[#e6ca65]">
              Rahul &amp; Lakshmi Priya
            </p>
            <p>
              Sri Ramesh Kumar &amp; Smt. Lakshmi Devi
            </p>
            <p>
              Sri Suresh Kumar &amp; Smt. Padmavathi
            </p>
          </div>

          <div className="pt-4 border-t border-[#d4af37]/20 text-[11px] text-[#8a7263]">
            <span>Sri Lakshmi Convention Hall · Hyderabad, Telangana</span>
            <span className="block mt-1">22 November 2026 · Muhurtham 10:30 AM · Reception 7:00 PM</span>
          </div>
        </div>
      </footer>

      {/* RSVP Slot Modal */}
      <RsvpSlotModal
        isOpen={isRsvpOpen}
        onClose={() => setIsRsvpOpen(false)}
      />
    </div>
  );
};
