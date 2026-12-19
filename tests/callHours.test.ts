import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CALL_HOURS, CALL_HOURS_SENTENCE, callWindowIn, parseBookingUrl, trackPosition } from '../src/callHours';

// Intl separates the time from AM/PM with a narrow no-break space.
const windowIn = (zone: string, date: string) => {
  const { from, to, startsPreviousDay } = callWindowIn(zone, new Date(date));
  return { from: from.replace(/\s/g, ' '), to: to.replace(/\s/g, ' '), startsPreviousDay };
};

test('converts the call day into a visitor zone, following daylight saving', () => {
  assert.deepEqual(windowIn('America/New_York', '2026-01-14T12:00:00Z'), { from: '11:30 PM', to: '12:30 PM', startsPreviousDay: true });
  assert.deepEqual(windowIn('America/New_York', '2026-07-15T12:00:00Z'), { from: '12:30 AM', to: '12:30 PM', startsPreviousDay: false });
  assert.deepEqual(windowIn('Europe/London', '2026-01-14T12:00:00Z'), { from: '4:30 AM', to: '5:30 PM', startsPreviousDay: false });
  assert.deepEqual(windowIn('Asia/Kolkata', '2026-07-15T12:00:00Z'), { from: '10:00 AM', to: '10:00 PM', startsPreviousDay: false });
});

test('states every region and keeps its bar inside the track', () => {
  assert.match(CALL_HOURS_SENTENCE, /9am–5pm UK time/);
  assert.match(CALL_HOURS_SENTENCE, /9am–12:30pm US Eastern \(6am–9:30am Pacific\)/);
  for (const window of CALL_HOURS) {
    const { left, width } = trackPosition(window);
    assert.ok(left >= 0 && width > 0 && left + width <= 100, window.region);
  }
});

test('accepts only https Cal.com and Calendly event links', () => {
  assert.equal(parseBookingUrl('https://cal.com/studio/discovery'), 'https://cal.com/studio/discovery');
  assert.equal(parseBookingUrl(' https://calendly.com/studio/30min '), 'https://calendly.com/studio/30min');
  for (const value of [undefined, '', 'cal.com/studio', 'http://cal.com/studio', 'https://cal.com/', 'https://cal.com.example.com/x']) {
    assert.equal(parseBookingUrl(value), null, String(value));
  }
});
