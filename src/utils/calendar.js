/**
 * Calendar helpers for Apple Calendar (.ics download) and Google Calendar URL.
 */

function escapeIcsText(value = '') {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

function getUtcTimestamp() {
  const now = new Date();
  return now.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
}

/**
 * Generates an RFC 5545 compliant .ics file and triggers a browser download.
 */
export function downloadAppleCalendarIcs(calendar) {
  const uid = `${calendar.startDate}-princy-parthiv@wedding-invitation`;
  const dtStartLine = calendar.isTimedEvent
    ? `DTSTART:${calendar.startDate}`
    : `DTSTART;VALUE=DATE:${calendar.startDate}`;
  const dtEndLine = calendar.isTimedEvent
    ? `DTEND:${calendar.endDate}`
    : `DTEND;VALUE=DATE:${calendar.endDate}`;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Shankar-Parvati Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${getUtcTimestamp()}`,
    dtStartLine,
    dtEndLine,
    `SUMMARY:${escapeIcsText(calendar.title)}`,
    `DESCRIPTION:${escapeIcsText(calendar.description)}`,
    `LOCATION:${escapeIcsText(calendar.location)}`,
    'STATUS:CONFIRMED',
    'TRANSP:OPAQUE',
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:Reminder: ${escapeIcsText(calendar.title)} tomorrow!`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', calendar.icsFileName || 'wedding-invitation.ics');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Returns a pre-filled Google Calendar event creation URL.
 */
export function buildGoogleCalendarUrl(calendar) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: calendar.title,
    dates: `${calendar.startDate}/${calendar.endDate}`,
    details: calendar.description,
    location: calendar.location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
