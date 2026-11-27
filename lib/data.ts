export type Service = {
  id: string;
  name: string;
  duration: number; // minutes
  price: number;
  description: string;
};

export const services: Service[] = [
  {
    id: 'signature-massage',
    name: 'Signature Massage',
    duration: 60,
    price: 120,
    description: 'A full-body massage blending long strokes and pressure work, tailored to what your body needs that day.',
  },
  {
    id: 'hot-stone',
    name: 'Hot Stone Therapy',
    duration: 75,
    price: 145,
    description: 'Warmed basalt stones ease deep muscle tension while easing you into a slower state of mind.',
  },
  {
    id: 'facial-renewal',
    name: 'Renewal Facial',
    duration: 50,
    price: 110,
    description: 'A layered cleanse, exfoliation, and mask suited to your skin, finished with a facial massage.',
  },
  {
    id: 'body-scrub',
    name: 'Botanical Body Scrub',
    duration: 45,
    price: 95,
    description: 'A dry-brush and scrub treatment using ground herbs and oils, followed by a light moisturizing wrap.',
  },
  {
    id: 'couples-retreat',
    name: 'Couples Retreat',
    duration: 90,
    price: 260,
    description: 'Side-by-side massages in our private room, with tea and quiet time after.',
  },
];

export const faqs: { q: string; a: string }[] = [
  { q: 'What should I do before my appointment?', a: 'Arrive 10–15 minutes early, avoid heavy meals right before, and let us know about any injuries or sensitivities when you book.' },
  { q: 'What is your cancellation policy?', a: 'We ask for at least 24 hours notice. Cancellations inside 24 hours may be charged 50% of the service price.' },
  { q: 'Do you accommodate pregnancy or injuries?', a: 'Yes — tell us when booking and we will match you with a suitable treatment and adjust pressure and positioning.' },
  { q: 'What should I wear?', a: 'Whatever you are comfortable in. You will be professionally draped throughout any massage or body treatment.' },
  { q: 'Do you offer gift cards?', a: 'Yes, gift cards are available for any service or dollar amount — ask at the front desk or by phone.' },
];
