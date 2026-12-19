/**
 * When we take calls, and the booking calendar link.
 *
 * `CALL_HOURS` is the single source for every overlap statement on the site.
 * Each window is written in the client's own local time, so it stays true when
 * their clocks change (India's never do).
 */

export interface CallWindow {
  region: string;
  timeZone: string;
  /** Local start and end of the window, 24-hour "HH:MM". */
  from: string;
  to: string;
}

export const CALL_HOURS: CallWindow[] = [
  { region: 'United Kingdom', timeZone: 'Europe/London', from: '09:00', to: '17:00' },
  { region: 'Central Europe', timeZone: 'Europe/Berlin', from: '10:00', to: '18:00' },
  { region: 'US Eastern', timeZone: 'America/New_York', from: '09:00', to: '12:30' },
  { region: 'US Pacific', timeZone: 'America/Los_Angeles', from: '06:00', to: '09:30' },
];

const minutes = (time: string) => {
  const [hour, minute] = time.split(':').map(Number);
  return hour * 60 + minute;
};

/** "09:00" -> "9am", "12:30" -> "12:30pm". */
export function formatTime(time: string) {
  const total = minutes(time);
  const hour = Math.floor(total / 60);
  const minute = total % 60;
  return `${hour % 12 || 12}${minute ? `:${String(minute).padStart(2, '0')}` : ''}${hour < 12 ? 'am' : 'pm'}`;
}

export const formatWindow = ({ from, to }: CallWindow) => `${formatTime(from)}–${formatTime(to)}`;

const windowFor = (region: string) => formatWindow(CALL_HOURS.find((entry) => entry.region === region)!);

export const CALL_HOURS_SENTENCE =
  `Calls are available ${windowFor('United Kingdom')} UK time, ${windowFor('Central Europe')} Central European time ` +
  `and ${windowFor('US Eastern')} US Eastern (${windowFor('US Pacific')} Pacific), Monday to Friday.`;

/** The part of the client's day, as percentages of a track, that a window covers. */
export const TRACK = { from: '06:00', to: '20:00' };

export function trackPosition({ from, to }: CallWindow) {
  const span = minutes(TRACK.to) - minutes(TRACK.from);
  return {
    left: ((minutes(from) - minutes(TRACK.from)) / span) * 100,
    width: ((minutes(to) - minutes(from)) / span) * 100,
  };
}

/* -------------------------------------------------------------------------- */
/* A visitor's own time zone                                                  */
/* -------------------------------------------------------------------------- */

/** How far a zone's wall clock is ahead of UTC at a given instant. */
function offsetMs(instant: number, timeZone: string) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone,
      hourCycle: 'h23',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
      .formatToParts(instant)
      .map((part) => [part.type, part.value]),
  );
  const wall = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute, +parts.second);
  return wall - Math.floor(instant / 1000) * 1000;
}

/** The instant at which the clock in `timeZone` reads `time` on `date`'s UTC day. */
function zonedInstant(date: Date, time: string, timeZone: string) {
  const wall = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) + minutes(time) * 60_000;
  const guess = wall - offsetMs(wall, timeZone);
  return new Date(wall - offsetMs(guess, timeZone));
}

/**
 * The whole daily call window in a visitor's zone: from the start of our working
 * day in India to the end of the US Eastern window.
 */
export function callWindowIn(visitorZone: string, date: Date) {
  const eastern = CALL_HOURS.find((entry) => entry.region === 'US Eastern')!;
  const time = new Intl.DateTimeFormat('en-US', { timeZone: visitorZone, hour: 'numeric', minute: '2-digit' });
  const day = new Intl.DateTimeFormat('en-US', { timeZone: visitorZone, day: 'numeric' });
  const start = zonedInstant(date, '10:00', 'Asia/Kolkata');
  const end = zonedInstant(date, eastern.to, eastern.timeZone);
  return {
    from: time.format(start),
    to: time.format(end),
    startsPreviousDay: day.format(start) !== day.format(end),
  };
}

/* -------------------------------------------------------------------------- */
/* Booking calendar                                                           */
/* -------------------------------------------------------------------------- */

const BOOKING_HOSTS = ['cal.com', 'app.cal.com', 'cal.eu', 'calendly.com'];

/** Accepts an https Cal.com or Calendly event link; anything else is ignored. */
export function parseBookingUrl(value: string | undefined) {
  if (!value) return null;
  try {
    const url = new URL(value.trim());
    const allowed = url.protocol === 'https:' && BOOKING_HOSTS.includes(url.hostname) && url.pathname.length > 1;
    return allowed ? url.toString() : null;
  } catch {
    return null;
  }
}

/** Null until NEXT_PUBLIC_BOOKING_URL is set; the site then keeps to the enquiry form. */
export const BOOKING_URL = parseBookingUrl(process.env.NEXT_PUBLIC_BOOKING_URL);
