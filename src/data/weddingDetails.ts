/**
 * Royal Wedding Details & Constants
 * Single source of truth for Rahul Kumar & Lakshmi Priya's wedding.
 * Read-only for invited relatives.
 */

export interface EventItem {
  time: string;
  period: 'Morning' | 'Evening';
  title: string;
  subtitle: string;
  description: string;
}

export const WEDDING_DETAILS = {
  groom: {
    name: 'Rahul Kumar',
    fatherName: 'Sri Ramesh Kumar',
    motherName: 'Smt. Lakshmi Devi',
    familyTitle: 'The Kumar Family',
  },
  bride: {
    name: 'Lakshmi Priya',
    fatherName: 'Sri Suresh Kumar',
    motherName: 'Smt. Padmavathi',
    familyTitle: 'The Suresh Kumar Family',
  },
  date: {
    fullDateString: 'Sunday, 22 November 2026',
    dateNumber: '22',
    month: 'November',
    year: '2026',
    dayOfWeek: 'Sunday',
    // ISO string for Countdown calculation (Asia/Kolkata timezone: UTC+05:30)
    targetIso: '2026-11-22T10:30:00+05:30',
  },
  timings: {
    muhurtham: '10:30 AM',
    reception: '7:00 PM',
  },
  venue: {
    name: 'Sri Lakshmi Convention Hall',
    location: 'Hyderabad, Telangana',
    fullAddress: 'Sri Lakshmi Convention Hall, Near Outer Ring Road, Gachibowli - Shamshabad Link, Hyderabad, Telangana 500075',
    googleMapsUrl: 'https://maps.google.com/?q=Sri+Lakshmi+Convention+Hall+Hyderabad+Telangana',
    mapEmbedQuery: 'Sri Lakshmi Convention Hall Hyderabad',
  },
  rsvp: {
    destinationEmail: 'mbugamerz9849@gmail.com',
    slots: [
      {
        id: 'both',
        label: 'Both Celebrations (Full Day)',
        timing: 'Muhurtham (10:30 AM) & Reception (7:00 PM)',
        desc: 'Join us for the sacred wedding ceremonies, traditional lunch, and evening reception gala.',
      },
      {
        id: 'muhurtham',
        label: 'Muhurtham Only (Morning)',
        timing: '10:30 AM onwards',
        desc: 'Witness the holy vivaha mangalya sutra ceremony followed by traditional wedding feast.',
      },
      {
        id: 'reception',
        label: 'Reception Only (Evening)',
        timing: '7:00 PM onwards',
        desc: 'Celebrate the reception evening with dinner, music, and blessings for the newlyweds.',
      },
    ],
  },
  timeline: [
    {
      time: '10:30 AM',
      period: 'Morning',
      title: 'Auspicious Muhurtham',
      subtitle: 'Kanyadaanam & Mangalasutra Dharana',
      description: 'The sacred Hindu Vedic wedding rituals and vows tying two souls for seven lifetimes.',
    },
    {
      time: '12:30 PM',
      period: 'Morning',
      title: 'Kalyana Bhojanam',
      subtitle: 'Traditional Grand Lunch Feast',
      description: 'Authentic royal traditional banquet served on banana leaves with seasonal delicacies.',
    },
    {
      time: '07:00 PM',
      period: 'Evening',
      title: 'Grand Reception',
      subtitle: 'Welcome of Newlyweds & Felicitations',
      description: 'An enchanting evening of celebrations, blessings, stage photography, and joyful fellowship.',
    },
    {
      time: '08:30 PM',
      period: 'Evening',
      title: 'Royal Dinner Banquet',
      subtitle: 'Culinary Delights & Celebrations',
      description: 'Lavish multi-cuisine banquet accompanied by live classical instrumental melodies.',
    },
  ] as EventItem[],
  dressCode: {
    attire: 'Traditional Silk & Royal Pastels',
    description: 'We welcome you in traditional Indian celebratory attire — Pattu sarees, Kanjeevarams, Kurtas, or Sherwanis in gentle pastels, ivory, and royal festive tones.',
  },
  giftPreference: {
    message: 'Your presence, heartfelt prayers, and warm blessings are the only gifts we cherish.',
  },
} as const;
