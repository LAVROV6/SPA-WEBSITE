import { NextRequest, NextResponse } from 'next/server';
import { createBooking, getBusyTimes } from '@/lib/googleCalendar';

const TIME_ZONE = process.env.SPA_TIME_ZONE || 'America/New_York';

export async function POST(req: NextRequest) {
  try {
    const { name, email, phone, serviceName, duration, startISO, notes } = await req.json();

    if (!name || !email || !serviceName || !duration || !startISO) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const start = new Date(startISO);
    const end = new Date(start.getTime() + Number(duration) * 60000);

    if (start.getTime() < Date.now()) {
      return NextResponse.json({ error: 'That time has already passed' }, { status: 400 });
    }

    // Re-check the slot is still free right before booking, to avoid double-booking.
    if (process.env.GOOGLE_CLIENT_EMAIL) {
      const busy = await getBusyTimes(start.toISOString(), end.toISOString());
      const stillFree = !busy.some((b) => {
        if (!b.start || !b.end) return false;
        return start.getTime() < new Date(b.end).getTime() && end.getTime() > new Date(b.start).getTime();
      });
      if (!stillFree) {
        return NextResponse.json({ error: 'That slot was just booked — please pick another time.' }, { status: 409 });
      }

      const event = await createBooking({
        summary: `${serviceName} — ${name}`,
        description: `Client: ${name}\nEmail: ${email}\nPhone: ${phone || 'n/a'}\nNotes: ${notes || 'none'}`,
        startISO: start.toISOString(),
        endISO: end.toISOString(),
        attendeeEmail: email,
        timeZone: TIME_ZONE,
      });

      return NextResponse.json({ success: true, eventId: event.id, htmlLink: event.htmlLink });
    }

    // Calendar not configured — accept the booking anyway so the flow is testable end-to-end.
    return NextResponse.json({ success: true, eventId: 'demo-mode', htmlLink: null });
  } catch (err) {
    console.error('Booking error:', err);
    return NextResponse.json({ error: 'Could not complete booking' }, { status: 500 });
  }
}
