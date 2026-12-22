import React, { useState, useEffect } from 'react';
import { X, Check, Heart, Mail, MessageSquare, Users, Calendar, Phone, Sparkles } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingDetails';

interface RsvpSlotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RsvpSlotModal: React.FC<RsvpSlotModalProps> = ({ isOpen, onClose }) => {
  const [guestName, setGuestName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedSlot, setSelectedSlot] = useState<string>('both');
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(0);
  const [blessings, setBlessings] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [mailtoUrl, setMailtoUrl] = useState('');

  // Load existing RSVP if previously filled on this device
  useEffect(() => {
    try {
      const saved = localStorage.getItem('wedding_rsvp_rahul_lakshmi');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.guestName) {
          setGuestName(parsed.guestName);
          setPhoneNumber(parsed.phoneNumber || '');
          setSelectedSlot(parsed.selectedSlot || 'both');
          setAdults(parsed.adults || 2);
          setChildren(parsed.children || 0);
          setBlessings(parsed.blessings || '');
          setIsSubmitted(true);
        }
      }
    } catch {
      // Ignored
    }
  }, []);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;

    const slotObj = WEDDING_DETAILS.rsvp.slots.find((s) => s.id === selectedSlot);
    const slotTitle = slotObj ? `${slotObj.label} (${slotObj.timing})` : selectedSlot;
    const totalGuests = adults + children;

    // Structured Email Content
    const emailSubject = encodeURIComponent(`Wedding RSVP & Slot Booking: ${guestName.trim()}`);
    const emailBody = encodeURIComponent(
      `DEAR WEDDING HOSTS,\n\n` +
      `Here is our Wedding Attendance Confirmation & Slot Booking for the auspicious marriage of Rahul Kumar & Lakshmi Priya.\n\n` +
      `--------------------------------------------------\n` +
      `• Guest / Family Name: ${guestName.trim()}\n` +
      `• Contact Number: ${phoneNumber.trim() || 'Not specified'}\n` +
      `• Selected Attendance Slot: ${slotTitle}\n` +
      `• Total Guests: ${totalGuests} (Adults: ${adults}, Children: ${children})\n` +
      `• Venue: ${WEDDING_DETAILS.venue.name}, Hyderabad\n` +
      `• Wedding Date: Sunday, 22 November 2026\n` +
      `--------------------------------------------------\n\n` +
      `HEARTFELT BLESSINGS & WISHES:\n` +
      `"${blessings.trim() || 'Wishing the wonderful couple eternal happiness and boundless love!'}"\n\n` +
      `Sent via Rahul & Lakshmi Priya Digital Wedding Invitation`
    );

    const generatedMailto = `mailto:${WEDDING_DETAILS.rsvp.destinationEmail}?subject=${emailSubject}&body=${emailBody}`;
    setMailtoUrl(generatedMailto);

    // Save in LocalStorage
    try {
      localStorage.setItem(
        'wedding_rsvp_rahul_lakshmi',
        JSON.stringify({
          guestName: guestName.trim(),
          phoneNumber: phoneNumber.trim(),
          selectedSlot,
          adults,
          children,
          blessings: blessings.trim(),
          submittedAt: new Date().toISOString(),
        })
      );
    } catch {
      // Ignored
    }

    setIsSubmitted(true);

    // Trigger user's mail client directly
    window.location.href = generatedMailto;
  };

  const slotObject = WEDDING_DETAILS.rsvp.slots.find((s) => s.id === selectedSlot);

  // WhatsApp share link
  const whatsappText = encodeURIComponent(
    `Namaste! We are delighted to confirm our attendance for the wedding of Rahul Kumar & Lakshmi Priya.\n\n` +
    `Family: ${guestName}\n` +
    `Slot: ${slotObject?.label}\n` +
    `Guests: ${adults + children}\n` +
    `Venue: Sri Lakshmi Convention Hall, Hyderabad`
  );
  const whatsappUrl = `https://wa.me/?text=${whatsappText}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl bg-gradient-to-b from-[#fdfbf7] to-[#f7f2ea] border border-[#d4af37]/60 shadow-2xl p-5 sm:p-7 text-[#2c1d1f]"
        style={{
          boxShadow: '0 25px 50px -12px rgba(91, 21, 35, 0.4), 0 0 35px rgba(212, 175, 55, 0.2)',
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          type="button"
          aria-label="Close RSVP modal"
          className="absolute top-4 right-4 p-2 rounded-full text-[#8a7263] hover:text-[#59101c] hover:bg-[#ebdcc8]/50 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Top Ornament */}
        <div className="text-center mb-5">
          <span className="text-[#8e283b] text-xs font-semibold tracking-widest uppercase">
            ॥ श्री गणेशाय नमः ॥
          </span>
          <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#59101c] mt-1">
            Confirm Your Attendance
          </h2>
          <p className="text-xs text-[#8a7263] mt-1 max-w-xs mx-auto">
            Please book your celebration slot to help us prepare a gracious reception for you.
          </p>
        </div>

        {isSubmitted ? (
          /* Confirmation Success State */
          <div className="text-center py-6 px-4 bg-white/70 rounded-xl border border-[#d4af37]/40 shadow-sm animate-in zoom-in-95 duration-300">
            <div className="w-14 h-14 rounded-full bg-[#59101c] text-[#f7e6a4] flex items-center justify-center mx-auto mb-3 shadow-md">
              <Check className="w-7 h-7 stroke-[2.5]" />
            </div>

            <h3 className="font-serif-luxury text-xl font-bold text-[#59101c]">
              Attendance Slot Booked!
            </h3>
            <p className="text-sm font-medium text-[#735848] mt-1">
              Thank you, <span className="font-semibold text-[#59101c]">{guestName}</span>!
            </p>

            <div className="mt-4 p-3.5 rounded-lg bg-[#faf5eb] border border-[#d4af37]/30 text-left text-xs space-y-1.5 text-[#594237]">
              <div className="flex justify-between">
                <span className="text-[#8a7263]">Selected Slot:</span>
                <span className="font-semibold text-[#59101c]">{slotObject?.label}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8a7263]">Guests Attending:</span>
                <span className="font-semibold">{adults} Adults, {children} Children</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8a7263]">Wedding Date:</span>
                <span className="font-semibold">22 Nov 2026</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8a7263]">Venue:</span>
                <span className="font-semibold">Sri Lakshmi Convention Hall</span>
              </div>
            </div>

            {/* Email dispatch explanation */}
            <div className="mt-4 p-2.5 rounded-lg bg-[#59101c]/5 text-[11px] text-[#735848] flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#8e283b] shrink-0" />
              <span>
                RSVP details prepared for <strong className="text-[#59101c]">{WEDDING_DETAILS.rsvp.destinationEmail}</strong>.
              </span>
            </div>

            {/* Action buttons */}
            <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
              <a
                href={mailtoUrl}
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#59101c] text-[#f7e6a4] text-xs font-semibold flex items-center justify-center gap-2 hover:bg-[#460b15] shadow-md transition-colors"
              >
                <Mail className="w-4 h-4" />
                Open Email Client Again
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#25d366] text-white text-xs font-semibold flex items-center justify-center gap-2 hover:bg-[#20b858] shadow-md transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                Share on WhatsApp
              </a>
            </div>

            <button
              type="button"
              onClick={() => setIsSubmitted(false)}
              className="mt-3 text-xs text-[#8a7263] hover:text-[#59101c] underline transition-colors"
            >
              Need to modify details? Edit RSVP
            </button>
          </div>
        ) : (
          /* RSVP Input Form */
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            {/* Guest Name */}
            <div>
              <label htmlFor="guestName" className="block text-xs font-semibold uppercase tracking-wider text-[#735848] mb-1">
                Your Full Name / Family Name *
              </label>
              <input
                id="guestName"
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g. Ramesh Chandra & Family"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#d4af37]/50 bg-white/90 text-sm focus:outline-none focus:ring-2 focus:ring-[#8e283b] transition"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label htmlFor="phoneNumber" className="block text-xs font-semibold uppercase tracking-wider text-[#735848] mb-1">
                Contact Phone / WhatsApp *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 absolute left-3.5 top-3 text-[#b8860b]" />
                <input
                  id="phoneNumber"
                  type="tel"
                  required
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="e.g. +91 98490 12345"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#d4af37]/50 bg-white/90 text-sm focus:outline-none focus:ring-2 focus:ring-[#8e283b] transition"
                />
              </div>
            </div>

            {/* Slot Selection */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#735848] mb-1.5 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#b8860b]" />
                Select Attendance Slot *
              </label>
              <div className="grid grid-cols-1 gap-2">
                {WEDDING_DETAILS.rsvp.slots.map((slot) => {
                  const isChecked = selectedSlot === slot.id;
                  return (
                    <label
                      key={slot.id}
                      className={`relative flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                        isChecked
                          ? 'border-[#8e283b] bg-[#59101c]/5 shadow-sm'
                          : 'border-[#d4af37]/30 bg-white/70 hover:bg-white'
                      }`}
                    >
                      <input
                        type="radio"
                        name="weddingSlot"
                        value={slot.id}
                        checked={isChecked}
                        onChange={() => setSelectedSlot(slot.id)}
                        className="mt-1 text-[#8e283b] focus:ring-[#8e283b]"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-[#59101c]">
                            {slot.label}
                          </span>
                          <span className="text-[11px] font-medium text-[#b8860b] tabular-nums">
                            {slot.timing}
                          </span>
                        </div>
                        <p className="text-xs text-[#735848] mt-0.5 leading-snug">
                          {slot.desc}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Guest Count */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#735848] mb-1.5 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#b8860b]" />
                Number of Guests Attending
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-2.5 rounded-xl border border-[#d4af37]/40 bg-white/80">
                  <span className="block text-[11px] text-[#735848] font-medium mb-1">
                    Adults
                  </span>
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setAdults((prev) => Math.max(1, prev - 1))}
                      className="w-7 h-7 rounded-lg bg-[#ede1cc] text-[#59101c] font-bold text-sm flex items-center justify-center hover:bg-[#e0cfb4]"
                    >
                      -
                    </button>
                    <span className="font-serif-luxury text-lg font-bold text-[#59101c] tabular-nums">
                      {adults}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAdults((prev) => Math.min(10, prev + 1))}
                      className="w-7 h-7 rounded-lg bg-[#ede1cc] text-[#59101c] font-bold text-sm flex items-center justify-center hover:bg-[#e0cfb4]"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl border border-[#d4af37]/40 bg-white/80">
                  <span className="block text-[11px] text-[#735848] font-medium mb-1">
                    Children (Under 12)
                  </span>
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setChildren((prev) => Math.max(0, prev - 1))}
                      className="w-7 h-7 rounded-lg bg-[#ede1cc] text-[#59101c] font-bold text-sm flex items-center justify-center hover:bg-[#e0cfb4]"
                    >
                      -
                    </button>
                    <span className="font-serif-luxury text-lg font-bold text-[#59101c] tabular-nums">
                      {children}
                    </span>
                    <button
                      type="button"
                      onClick={() => setChildren((prev) => Math.min(8, prev + 1))}
                      className="w-7 h-7 rounded-lg bg-[#ede1cc] text-[#59101c] font-bold text-sm flex items-center justify-center hover:bg-[#e0cfb4]"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Special Wishes */}
            <div>
              <label htmlFor="blessings" className="block text-xs font-semibold uppercase tracking-wider text-[#735848] mb-1 flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 text-[#8e283b]" />
                Blessings & Warm Wishes for the Couple
              </label>
              <textarea
                id="blessings"
                rows={2}
                value={blessings}
                onChange={(e) => setBlessings(e.target.value)}
                placeholder="Share your warm blessings and wishes..."
                className="w-full px-3.5 py-2 rounded-xl border border-[#d4af37]/50 bg-white/90 text-sm focus:outline-none focus:ring-2 focus:ring-[#8e283b] transition resize-none"
              />
            </div>

            {/* Info note */}
            <div className="text-[11px] text-[#8a7263] flex items-center gap-1.5 pt-1">
              <Sparkles className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
              <span>
                Booking notifications are directed to <strong>{WEDDING_DETAILS.rsvp.destinationEmail}</strong>.
              </span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#6b1724] to-[#8e283b] text-[#f7e6a4] font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-95 active:scale-[0.99] shadow-lg shadow-[#6b1724]/20 transition-all cursor-pointer"
            >
              <Mail className="w-4 h-4 text-[#f7e6a4]" />
              Confirm Attendance & Send RSVP
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
