/**
 * Helper to generate Google Calendar URL and downloadable .ics file
 * for Rahul Kumar & Lakshmi Priya's wedding.
 */

export function getGoogleCalendarUrl(): string {
  const title = encodeURIComponent('Wedding: Rahul Kumar & Lakshmi Priya');
  // 22 Nov 2026 10:30 AM IST (UTC: 22 Nov 2026 05:00:00Z) to 22 Nov 2026 23:00 IST (UTC: 17:30:00Z)
  const startUtc = '20261122T050000Z';
  const endUtc = '20261122T173000Z';
  const details = encodeURIComponent(
    'You are cordially invited to celebrate the wedding ceremonies of Rahul Kumar & Lakshmi Priya.\n' +
    'Muhurtham: 10:30 AM\n' +
    'Reception: 7:00 PM\n' +
    'Venue: Sri Lakshmi Convention Hall, Hyderabad, Telangana.'
  );
  const location = encodeURIComponent('Sri Lakshmi Convention Hall, Hyderabad, Telangana, India');

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startUtc}/${endUtc}&details=${details}&location=${location}`;
}

export function downloadIcsFile(): void {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Rahul & Lakshmi Priya//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'SUMMARY:Wedding: Rahul Kumar & Lakshmi Priya',
    'UID:rahul-lakshmi-wedding-20261122@weddinginvitation',
    'DTSTAMP:20261010T120000Z',
    'DTSTART:20261122T050000Z',
    'DTEND:20261122T173000Z',
    'DESCRIPTION:Wedding of Rahul Kumar & Lakshmi Priya.\\nMuhurtham: 10:30 AM\\nReception: 7:00 PM\\nVenue: Sri Lakshmi Convention Hall, Hyderabad.',
    'LOCATION:Sri Lakshmi Convention Hall\\, Hyderabad\\, Telangana\\, India',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = window.URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Rahul_and_Lakshmi_Priya_Wedding.ics';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.URL.revokeObjectURL(url);
}
