import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Chatbot from '@/components/Chatbot';
import { services, faqs } from '@/lib/data';
import { business, visitSteps } from '@/lib/business';
import heroRoom from '@/public/images/hero-room.jpg';
import stoneBasin from '@/public/images/stone-basin.jpg';
import massageOil from '@/public/images/massage-oil.jpg';
import skincare from '@/public/images/skincare.jpg';

const eyebrow = 'text-[11px] uppercase tracking-[0.3em] text-umber';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="max-w-6xl mx-auto px-6 pt-12 pb-24 md:pt-20 md:pb-32 grid md:grid-cols-[1.15fr_1fr] gap-14 md:gap-20 items-center">
          <div className="animate-rise">
            <p className={`${eyebrow} mb-6`}>Open Tuesday to Sunday</p>
            <h1 className="font-display font-medium text-[3.4rem] md:text-[5.5rem] leading-[0.95] tracking-[-0.01em] text-olive">
              An hour that
              <br />
              <em className="font-normal text-umber">belongs</em> to you.
            </h1>
            <p className="mt-8 text-lg text-bark/70 max-w-md leading-relaxed">
              Massage, skincare, and body treatments in a quiet, sunlit room. Pick a time that suits
              you and book in under a minute.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link
                href="/book"
                className="bg-olive text-paper px-8 py-4 rounded-full font-medium tracking-wide hover:bg-moss transition-colors focus-ring shadow-[0_10px_30px_-12px_rgba(61,70,49,0.6)]"
              >
                Book a visit
              </Link>
              <a
                href="#services"
                className="group inline-flex items-center gap-2 text-bark/75 hover:text-olive focus-ring"
              >
                See the treatments
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
            <dl className="mt-14 flex gap-10 text-sm">
              <div>
                <dt className="text-bark/50">Treatments from</dt>
                <dd className="font-display text-3xl text-olive mt-1">
                  ${Math.min(...services.map((s) => s.price))}
                </dd>
              </div>
              <div className="border-l border-bark/15 pl-10">
                <dt className="text-bark/50">Hours</dt>
                <dd className="font-display text-3xl text-olive mt-1">9 – 7</dd>
              </div>
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-md animate-rise-slow">
            <div className="relative aspect-[4/5] rounded-t-full overflow-hidden border border-olive/15 shadow-[0_40px_80px_-40px_rgba(31,33,25,0.45)]">
              <Image
                src={heroRoom}
                alt="A quiet treatment room with a linen-dressed massage table in soft morning light"
                fill
                priority
                placeholder="blur"
                sizes="(min-width: 768px) 28rem, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 md:-left-10 bg-paper/95 backdrop-blur border border-bark/10 rounded-2xl px-5 py-4 shadow-lg max-w-[15rem]">
              <p className="font-display italic text-xl text-olive leading-snug">
                “Nothing about the hour should end in a rush.”
              </p>
            </div>
          </div>
        </section>

        {/* Treatments: laid out like a printed menu, with dotted leaders to the price */}
        <section id="services" className="bg-paper border-y border-bark/10 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-6 py-24 grid lg:grid-cols-[1fr_1.6fr] gap-14">
            <div className="lg:sticky lg:top-28 self-start">
              <p className={eyebrow}>The menu</p>
              <h2 className="font-display font-medium text-5xl md:text-6xl text-olive mt-3">Treatments</h2>
              <p className="mt-5 text-bark/65 max-w-xs leading-relaxed">
                Every treatment is adjusted to you when you arrive: pressure, pace, and what to leave
                out.
              </p>
              <div className="hidden lg:block relative mt-10 aspect-[4/5] max-w-xs rounded-2xl overflow-hidden">
                <Image
                  src={skincare}
                  alt="Natural skincare in amber glass bottles beside a clay mask and olive leaves"
                  fill
                  placeholder="blur"
                  sizes="20rem"
                  className="object-cover"
                />
              </div>
            </div>
            <ul>
              {services.map((s) => (
                <li
                  key={s.id}
                  className="group py-8 border-b border-bark/10 first:pt-0 last:border-b-0"
                >
                  <div className="flex items-baseline gap-3">
                    <h3 className="font-display font-medium text-3xl text-bark group-hover:text-olive transition-colors">
                      {s.name}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="flex-1 border-b border-dotted border-bark/30 -translate-y-1.5"
                    />
                    <span className="font-display text-2xl text-bark">${s.price}</span>
                  </div>
                  <div className="mt-3 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <p className="text-bark/65 max-w-lg leading-relaxed">{s.description}</p>
                    <Link
                      href={`/book?service=${s.id}`}
                      className="shrink-0 text-sm font-medium text-umber hover:text-umber-dark border border-umber/30 hover:border-umber rounded-full px-4 py-1.5 transition-colors focus-ring"
                    >
                      Book · {s.duration} min
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Ambience band */}
        <section aria-label="Our space" className="relative h-[22rem] md:h-[30rem] overflow-hidden">
          <Image
            src={stoneBasin}
            alt=""
            fill
            placeholder="blur"
            sizes="100vw"
            className="object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-limewash via-limewash/70 to-transparent" />
          <div className="relative max-w-6xl mx-auto px-6 h-full flex items-center">
            <div className="max-w-md">
              <p className={eyebrow}>The space</p>
              <p className="mt-4 font-display font-medium text-4xl md:text-5xl leading-[1.05] text-olive">
                Warm stone, soft linen, <em className="font-normal">and nowhere else to be.</em>
              </p>
            </div>
          </div>
        </section>

        {/* A visit: a real sequence, so numbering is meaningful here */}
        <section id="visit" className="bg-olive text-paper scroll-mt-20">
          <div className="max-w-6xl mx-auto px-6 py-24 grid lg:grid-cols-[1fr_1.5fr] gap-14 items-center">
            <div className="relative aspect-[4/5] rounded-t-full overflow-hidden max-w-sm w-full mx-auto lg:mx-0">
              <Image
                src={massageOil}
                alt="A therapist warming massage oil in their hands above a linen-covered table"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 24rem, 100vw"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-straw">Your visit</p>
              <h2 className="font-display font-medium text-5xl md:text-6xl mt-3 max-w-md">
                What a visit looks like
              </h2>
              <ol className="mt-12 grid sm:grid-cols-2 gap-x-10 gap-y-10">
                {visitSteps.map((step, i) => (
                  <li key={step.title} className="border-t border-paper/20 pt-5">
                    <span className="font-display italic text-2xl text-straw">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display font-medium text-2xl mt-1">{step.title}</h3>
                    <p className="mt-2 text-sm text-paper/70 leading-relaxed">{step.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="max-w-3xl mx-auto px-6 py-24 scroll-mt-20">
          <p className={`${eyebrow} text-center`}>Good to know</p>
          <h2 className="font-display font-medium text-5xl md:text-6xl text-olive text-center mt-3">
            Questions
          </h2>
          <div className="mt-12 border-t border-bark/15">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-bark/15 py-6">
                <summary className="flex items-center justify-between gap-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden focus-ring">
                  <span className="font-display font-medium text-2xl text-bark group-open:text-olive">
                    {f.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className="grid place-items-center shrink-0 w-9 h-9 rounded-full border border-umber/30 text-umber text-lg transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-bark/70 leading-relaxed max-w-xl">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-sm text-bark/60 text-center">
            Something else? Ask in the chat at the bottom right of the screen.
          </p>
        </section>

        {/* Find us */}
        <section className="max-w-6xl mx-auto px-6 pb-24">
          <div className="relative rounded-[2rem] bg-sage-light border border-olive/15 px-8 py-14 md:px-16 grid md:grid-cols-[1.3fr_1fr] gap-10 items-center overflow-hidden">
            <div>
              <p className={eyebrow}>Find us</p>
              <h2 className="font-display font-medium text-4xl md:text-5xl text-olive mt-3">
                Come in and slow down.
              </h2>
              <p className="mt-4 text-bark/70">
                {business.address.join(', ')} · {business.hours[0].days}, {business.hours[0].time}
              </p>
            </div>
            <div className="md:text-right">
              <Link
                href="/book"
                className="inline-block bg-olive text-paper px-8 py-4 rounded-full font-medium tracking-wide hover:bg-moss transition-colors focus-ring"
              >
                Book a visit
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Chatbot />
    </>
  );
}
