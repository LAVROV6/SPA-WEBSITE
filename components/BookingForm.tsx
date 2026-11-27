'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { services } from '@/lib/data';
import BranchDivider from './BranchDivider';

const CLOSED_DAY = 1; // Monday

const pad = (n: number) => String(n).padStart(2, '0');
const toLocalISO = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

const field =
  'w-full bg-paper border border-bark/15 rounded-xl px-4 py-3 outline-none focus:border-moss focus-visible:ring-2 focus-visible:ring-moss/30';

function Step({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="flex items-baseline gap-3 font-display text-2xl text-olive mb-4">
        <span className="font-mono text-sm text-umber">{n}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function BookingForm() {
  const params = useSearchParams();
  const requested = params.get('service');
  const initialService = services.find((s) => s.id === requested)?.id ?? services[0].id;

  const [serviceId, setServiceId] = useState(initialService);
  const [days, setDays] = useState<Date[]>([]);
  const [date, setDate] = useState<string | null>(null);
  const [slots, setSlots] = useState<string[]>([]);
  const [tz, setTz] = useState<string | undefined>(undefined);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [slotsError, setSlotsError] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const service = useMemo(() => services.find((s) => s.id === serviceId)!, [serviceId]);

  // Build the next three weeks on the client so "today" matches the visitor's calendar.
  useEffect(() => {
    const base = new Date();
    base.setHours(12, 0, 0, 0);
    const list: Date[] = [];
    for (let i = 0; i < 21; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      list.push(d);
    }
    setDays(list);
    const first = list.find((d) => d.getDay() !== CLOSED_DAY);
    if (first) setDate(toLocalISO(first));
  }, []);

  useEffect(() => {
    if (!date) return;
    let cancelled = false;
    setSelectedSlot(null);
    setLoadingSlots(true);
    setSlotsError(false);
    fetch(`/api/calendar/availability?date=${date}&duration=${service.duration}`)
      .then((r) => {
        if (!r.ok) throw new Error('bad response');
        return r.json();
      })
      .then((data) => {
        if (cancelled) return;
        setSlots(data.slots || []);
        if (data.timeZone) setTz(data.timeZone);
      })
      .catch(() => {
        if (cancelled) return;
        setSlots([]);
        setSlotsError(true);
      })
      .finally(() => {
        if (!cancelled) setLoadingSlots(false);
      });
    return () => {
      cancelled = true;
    };
  }, [date, service.duration]);

  const timeFmt = useMemo(
    () => new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: tz }),
    [tz]
  );
  const longFmt = useMemo(
    () =>
      new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        timeZone: tz,
      }),
    [tz]
  );
  const hourFmt = useMemo(
    () => new Intl.DateTimeFormat('en-US', { hour: 'numeric', hour12: false, timeZone: tz }),
    [tz]
  );

  const groups = useMemo(() => {
    const hourOf = (iso: string) => Number(hourFmt.format(new Date(iso))) % 24;
    return [
      { label: 'Morning', items: slots.filter((s) => hourOf(s) < 12) },
      { label: 'Afternoon', items: slots.filter((s) => hourOf(s) >= 12 && hourOf(s) < 17) },
      { label: 'Evening', items: slots.filter((s) => hourOf(s) >= 17) },
    ].filter((g) => g.items.length > 0);
  }, [slots, hourFmt]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedSlot) return;
    setStatus('submitting');
    setErrorMsg('');

    try {
      const res = await fetch('/api/calendar/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          notes,
          serviceName: service.name,
          duration: service.duration,
          startISO: selectedSlot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'We could not complete the booking. Please try again.');
        setStatus('error');
        return;
      }
      setStatus('success');
    } catch {
      setErrorMsg('We could not reach the server. Check your connection and try again.');
      setStatus('error');
    }
  }

  if (status === 'success' && selectedSlot) {
    return (
      <div className="max-w-md mx-auto text-center bg-paper border border-bark/10 rounded-3xl px-8 py-12">
        <div className="text-moss w-24 mx-auto mb-6">
          <BranchDivider />
        </div>
        <h2 className="font-display text-3xl text-olive">You are booked</h2>
        <p className="mt-4 text-bark/80">
          {service.name}
          <br />
          {longFmt.format(new Date(selectedSlot))}
        </p>
        <p className="mt-4 text-sm text-bark/60">
          A calendar invitation is on its way to {email}.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus('idle');
            setSelectedSlot(null);
          }}
          className="mt-8 text-sm font-medium text-umber underline underline-offset-4 focus-ring"
        >
          Book another time
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid lg:grid-cols-[1fr_340px] gap-12 max-w-5xl mx-auto">
      <div className="space-y-12 min-w-0">
        <Step n="01" title="Choose a treatment">
          <fieldset>
            <legend className="sr-only">Treatment</legend>
            <div className="grid sm:grid-cols-2 gap-3">
              {services.map((s) => (
                <label key={s.id} className="block cursor-pointer">
                  <input
                    type="radio"
                    name="service"
                    value={s.id}
                    checked={serviceId === s.id}
                    onChange={() => setServiceId(s.id)}
                    className="peer sr-only"
                  />
                  <div className="rounded-2xl border border-bark/15 bg-paper/60 px-4 py-3.5 transition-colors peer-checked:border-moss peer-checked:bg-paper peer-checked:ring-1 peer-checked:ring-moss peer-focus-visible:ring-2 peer-focus-visible:ring-moss/40">
                    <p className="font-medium text-bark">{s.name}</p>
                    <p className="mt-0.5 font-mono text-xs text-bark/60">
                      {s.duration} min · ${s.price}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          </fieldset>
        </Step>

        <Step n="02" title="Pick a day">
          <div className="flex gap-2 overflow-x-auto pb-3 -mx-6 px-6 snap-x" role="group" aria-label="Day">
            {days.length === 0 && <p className="text-sm text-bark/50">Loading days…</p>}
            {days.map((d) => {
              const iso = toLocalISO(d);
              const closed = d.getDay() === CLOSED_DAY;
              const active = iso === date;
              return (
                <button
                  type="button"
                  key={iso}
                  disabled={closed}
                  aria-pressed={active}
                  onClick={() => setDate(iso)}
                  className={`snap-start shrink-0 w-[68px] flex flex-col items-center gap-1 rounded-2xl border px-2 py-3 transition-colors focus-ring ${
                    active
                      ? 'bg-olive text-paper border-olive'
                      : closed
                      ? 'border-bark/10 text-bark/30 cursor-not-allowed'
                      : 'bg-paper/60 border-bark/15 hover:border-moss'
                  }`}
                >
                  <span className="text-[11px] uppercase tracking-wider">
                    {d.toLocaleDateString('en-US', { weekday: 'short' })}
                  </span>
                  <span className="font-display text-2xl leading-none">{d.getDate()}</span>
                  <span className="text-[11px]">
                    {closed ? 'Closed' : d.toLocaleDateString('en-US', { month: 'short' })}
                  </span>
                </button>
              );
            })}
          </div>
        </Step>

        <Step n="03" title="Choose a time">
          <div aria-live="polite">
            {loadingSlots && <p className="text-sm text-bark/50">Checking the calendar…</p>}
            {slotsError && (
              <p className="text-sm text-umber-dark">
                We could not load times for that day. Try another day, or reload the page.
              </p>
            )}
            {!loadingSlots && !slotsError && date && groups.length === 0 && (
              <p className="text-sm text-bark/60">No openings that day. Try another day.</p>
            )}
          </div>
          <div className="space-y-5">
            {groups.map((g) => (
              <div key={g.label}>
                <p className="text-[11px] uppercase tracking-[0.2em] text-bark/50 mb-2">{g.label}</p>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {g.items.map((s) => (
                    <button
                      type="button"
                      key={s}
                      aria-pressed={selectedSlot === s}
                      onClick={() => setSelectedSlot(s)}
                      className={`font-mono text-sm rounded-xl px-2 py-2.5 border transition-colors focus-ring ${
                        selectedSlot === s
                          ? 'bg-olive text-paper border-olive'
                          : 'bg-paper/60 border-bark/15 hover:border-moss'
                      }`}
                    >
                      {timeFmt.format(new Date(s))}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Step>

        <Step n="04" title="Your details">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1.5">Name</label>
              <input id="name" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={field} />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1.5">Email</label>
              <input id="email" required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="phone" className="block text-sm font-medium mb-1.5">
                Phone <span className="text-bark/50 font-normal">(optional)</span>
              </label>
              <input id="phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={field} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="notes" className="block text-sm font-medium mb-1.5">
                Anything we should know <span className="text-bark/50 font-normal">(optional)</span>
              </label>
              <textarea
                id="notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Injuries, pregnancy, sensitivities, or pressure preference"
                className={field}
              />
            </div>
          </div>
        </Step>
      </div>

      <aside className="lg:sticky lg:top-24 self-start rounded-3xl bg-paper border border-bark/10 p-6">
        <p className="text-[11px] uppercase tracking-[0.2em] text-bark/50">Your visit</p>
        <p className="font-display text-2xl text-olive mt-2">{service.name}</p>
        <dl className="mt-4 space-y-3 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-bark/60">Length</dt>
            <dd>{service.duration} min</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-bark/60">When</dt>
            <dd className="text-right">
              {selectedSlot ? longFmt.format(new Date(selectedSlot)) : 'Choose a day and time'}
            </dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-bark/10 pt-3">
            <dt className="text-bark/60">Total</dt>
            <dd className="font-mono">${service.price}</dd>
          </div>
        </dl>

        <p className="mt-4 text-xs text-bark/55 leading-relaxed">
          Free to cancel up to 24 hours before. Inside 24 hours, 50% of the price may be charged.
        </p>

        <div aria-live="polite">
          {status === 'error' && <p className="mt-4 text-sm text-umber-dark">{errorMsg}</p>}
        </div>

        <button
          type="submit"
          disabled={!selectedSlot || status === 'submitting'}
          className="mt-5 w-full bg-umber text-paper rounded-full px-6 py-3.5 font-medium hover:bg-umber-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed focus-ring"
        >
          {status === 'submitting' ? 'Booking…' : 'Confirm appointment'}
        </button>
      </aside>
    </form>
  );
}
