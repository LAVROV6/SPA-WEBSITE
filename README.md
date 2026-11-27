# Aria Spa & Wellness

A full-stack booking website for a day spa. Visitors can browse treatments, book a time that syncs
with a real Google Calendar, and ask questions through an AI front-desk chatbot powered by Google Gemini.

**The demo runs without any API keys.** Clone it, run `npm install && npm run dev`, and the whole
booking flow works end to end in demo mode.

![Homepage](docs/screenshots/home.jpg)

<table>
  <tr>
    <td width="70%"><img src="docs/screenshots/booking.jpg" alt="Booking page" /></td>
    <td width="30%"><img src="docs/screenshots/mobile.jpg" alt="Mobile homepage" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Booking flow</sub></td>
    <td align="center"><sub>Mobile</sub></td>
  </tr>
</table>

---

## Features

- **Live availability booking.** Visitors pick a treatment, a day and a 30-minute slot. Open slots
  come from the calendar's free/busy data, so personal events and earlier bookings block those times
  automatically.
- **Google Calendar sync.** Each booking is written to the spa's calendar as an event, and the
  client is added as an attendee so they receive an invitation. Just before it confirms, the server
  checks again that the slot is still free, so two people can't book the same time.
- **Grounded AI chatbot.** A chat widget answers questions using only the spa's own services and FAQ
  data, passed to Gemini as a system prompt. It declines anything outside that data, such as medical
  advice or prices it doesn't have, and sends booking requests to the booking page.
- **Degrades gracefully.** If a key is missing, that feature falls back instead of breaking the site.
  Without the calendar keys, booking runs in demo mode; without the Gemini key, the chatbot says it
  isn't set up yet.
- **Responsive and accessible.** Works from phone to desktop, with keyboard focus styles, semantic
  HTML and support for reduced-motion settings.

## Tech stack

| Layer      | Choice                                                          |
| ---------- | --------------------------------------------------------------- |
| Framework  | Next.js 14 (App Router), React 18, TypeScript                   |
| Styling    | Tailwind CSS, `next/font` (Cormorant Garamond, Instrument Sans) |
| AI         | Google Gemini via `@google/genai`                               |
| Calendar   | Google Calendar API via `googleapis` (service-account auth)     |
| Dates      | `date-fns`, `date-fns-tz` (time-zone-correct slot calculation)  |
| Hosting    | Vercel, or any Node host                                        |

---

## Quick demo (2 minutes, no keys)

You need **Node.js 18.17 or newer**.

```bash
git clone https://github.com/LAVROV6/SPA-WEBSITE.git
cd SPA-WEBSITE
npm install
npm run dev
```

Open **http://localhost:3000** and try these:

1. Click **Book a visit**, then choose a treatment, a day and a time, and fill in a name and email.
   Click **Confirm appointment** to see the confirmation screen. In demo mode the booking is accepted
   but not written to a calendar.
2. Open the chat bubble in the bottom right. Without a key it explains that it isn't configured; add
   a Gemini key (below) to get real answers.

---

## Full setup

### 1. Environment variables

```bash
cp .env.example .env.local
```

| Variable              | Required for | Description                                                                 |
| --------------------- | ------------ | --------------------------------------------------------------------------- |
| `GEMINI_API_KEY`      | Chatbot      | Google Gemini API key                                                       |
| `GEMINI_MODEL`        | Optional     | Gemini model ID. Defaults to `gemini-2.5-flash`                             |
| `GOOGLE_CLIENT_EMAIL` | Calendar     | Service account email                                                       |
| `GOOGLE_PRIVATE_KEY`  | Calendar     | Service account private key, in quotes, with `\n` line breaks kept as they are |
| `GOOGLE_CALENDAR_ID`  | Calendar     | ID of the calendar bookings are written to                                  |
| `SPA_TIME_ZONE`       | Optional     | IANA time zone for business hours. Defaults to `America/New_York`           |

Restart `npm run dev` after editing `.env.local`, because Next.js only reads it at startup.

### 2. Chatbot (Gemini)

1. Create a key at [aistudio.google.com](https://aistudio.google.com) → **Get API key**.
2. Set `GEMINI_API_KEY` in `.env.local`.
3. Make sure the key's Google Cloud project has free-tier quota or billing turned on. A `402` or
   `RESOURCE_EXHAUSTED` error in the server log means the project is out of credits.

### 3. Google Calendar

A service account lets the site manage one business calendar without asking each visitor to sign in
with Google.

1. In [Google Cloud Console](https://console.cloud.google.com), create a project and enable the
   **Google Calendar API**.
2. Go to **Credentials → Create Credentials → Service Account**, open the new account, then
   **Keys → Add Key → JSON**.
3. From the downloaded JSON, copy `client_email` into `GOOGLE_CLIENT_EMAIL` and `private_key` into
   `GOOGLE_PRIVATE_KEY`.
4. In Google Calendar, open the calendar's settings, choose **Share with specific people**, add the
   service account email and give it **Make changes to events**.
5. Under **Integrate calendar**, copy the **Calendar ID** into `GOOGLE_CALENDAR_ID`.

The booking page will then show real availability, and each booking appears on the calendar.

---

## How it works

```
Browser ──► /book (BookingForm)
              │  GET  /api/calendar/availability?date=…&duration=…
              │        └─► Calendar free/busy  ─► open 30-min slots in SPA_TIME_ZONE
              │  POST /api/calendar/book
              │        └─► re-check free/busy ─► create event + invite the client
              │
          Chatbot ──► POST /api/chat
                       └─► Gemini, with services + FAQ from lib/data.ts as the system prompt
```

### Project structure

```
app/
  page.tsx                          Homepage: hero, treatments menu, visit steps, FAQ
  book/page.tsx                     Booking page
  api/chat/route.ts                 Gemini chatbot endpoint
  api/calendar/availability/route.ts  Open slots for a date
  api/calendar/book/route.ts        Creates the booking
components/                         Header, Footer, BookingForm, Chatbot
lib/
  data.ts                           Services, prices and FAQ (shared by the site and the chatbot)
  business.ts                       Address, phone, hours, visit steps
  googleCalendar.ts                 Calendar API helpers
public/images/                      Site photography
```

---

## Customizing

| To change…                     | Edit                                                                         |
| ------------------------------ | ---------------------------------------------------------------------------- |
| Services, prices, FAQ          | `lib/data.ts` (the chatbot's knowledge updates automatically)                |
| Address, phone, visit steps    | `lib/business.ts`                                                            |
| Opening hours and slot length  | `OPEN_HOUR`, `CLOSE_HOUR`, `SLOT_MINUTES`, `CLOSED_WEEKDAY` in `app/api/calendar/availability/route.ts` |
| Chatbot tone, hours, contact   | `SYSTEM_PROMPT` in `app/api/chat/route.ts`                                   |
| Colors and fonts               | `tailwind.config.js`, `app/layout.tsx`                                       |

## Deploying

The easiest host is [Vercel](https://vercel.com): import the repo, add the variables from
`.env.local` under **Settings → Environment Variables**, and deploy. On any other Node host, run:

```bash
npm run build && npm start
```

## Troubleshooting

- **`npm run dev` hangs, or the log shows `ENOSPC: System limit for number of file watchers reached`**
  (Linux). Run `WATCHPACK_POLLING=true npm run dev`, or raise the limit permanently:
  `echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf && sudo sysctl -p`
- **The chatbot replies "Sorry, something went wrong".** Check the terminal running the server for
  the error from Gemini, usually an invalid key or missing quota.
- **Photos appear blank the first time.** In dev mode Next.js prepares each image on its first
  request. Refresh the page.

## Limitations and next steps

- Clients can't cancel or reschedule on the site yet; staff do this in Google Calendar.
- No payments or deposits are taken.
- No admin dashboard; the Google Calendar is the source of truth.

## Credits

Aria Spa & Wellness is a fictional business made for this demo. The photography is AI-generated with
[Higgsfield](https://higgsfield.ai).
