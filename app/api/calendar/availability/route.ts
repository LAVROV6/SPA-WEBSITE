import { NextRequest, NextResponse } from 'next/server';
import { fromZonedTime } from 'date-fns-tz';
import { getBusyTimes } from '@/lib/googleCalendar';

export const dynamic = 'force-dynamic';

const OPEN_HOUR = 9;
const CLOSE_HOUR = 19;
const SLOT_MINUTES = 30;
const CLOSED_WEEKDAY = 1; // Monday
const TIME_ZONE = process.env.SPA_TIME_ZONE || 'America/New_York';

const pad = (n: number) => String(n).padStart(2, '0');

// GET /api/calendar/availability?date=2026-12-01&duration=60
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const date = searchParams.get('date'); // YYYY-MM-DD, in the spa's time zone
    const duration = Number(searchParams.get('duration') || 60);

    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return NextResponse.json({ error: 'Missing or invalid date' }, { status: 400 });
    }
    if (!Number.isFinite(duration) || duration <= 0) {
      return NextResponse.json({ error: 'Invalid duration' }, { status: 400 });
    }

    const weekday = new Date(`${date}T12:00:00Z`).getUTCDay();
    if (weekday === CLOSED_WEEKDAY) {
      return NextResponse.json({ slots: [], timeZone: TIME_ZONE });
    }

    // Opening and closing are built in the spa's time zone, so the slots are
    // correct no matter where the server runs.
    const open = fromZonedTime(`${date}T${pad(OPEN_HOUR)}:00:00`, TIME_ZONE);
    const close = fromZonedTime(`${date}T${pad(CLOSE_HOUR)}:00:00`, TIME_ZONE);

    let busy: { start?: string | null; end?: string | null }[] = [];
    if (process.env.GOOGLE_CLIENT_EMAIL) {
      busy = await getBusyTimes(open.toISOString(), close.toISOString());
    }

    const slots: string[] = [];
    const now = Date.now();
    for (let t = open.getTime(); t + duration * 60000 <= close.getTime(); t += SLOT_MINUTES * 60000) {
      const slotEnd = t + duration * 60000;
      const overlaps = busy.some((b) => {
        if (!b.start || !b.end) return false;
        return t < new Date(b.end).getTime() && slotEnd > new Date(b.start).getTime();
      });
      if (!overlaps && t > now) slots.push(new Date(t).toISOString());
    }

    return NextResponse.json({ slots, timeZone: TIME_ZONE });
  } catch (err) {
    console.error('Availability error:', err);
    return NextResponse.json({ error: 'Could not load availability' }, { status: 500 });
  }
}
