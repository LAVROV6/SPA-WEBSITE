import { Suspense } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingForm from '@/components/BookingForm';
import stoneBasin from '@/public/images/stone-basin.jpg';

export const metadata = {
  title: 'Book a visit · Aria Spa & Wellness',
};

export default function BookPage() {
  return (
    <>
      <Header />
      <section className="relative h-56 md:h-72 overflow-hidden border-b border-bark/10">
        <Image
          src={stoneBasin}
          alt=""
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-limewash via-limewash/75 to-transparent" />
        <div className="relative max-w-5xl mx-auto px-6 h-full flex flex-col justify-center">
          <p className="text-[11px] uppercase tracking-[0.3em] text-umber">Reserve your hour</p>
          <h1 className="font-display font-medium text-5xl md:text-7xl text-olive mt-2">Book a visit</h1>
          <p className="mt-3 text-bark/70 max-w-md">
            Choose a treatment, a day, and a time. You will get a calendar invitation straight away.
          </p>
        </div>
      </section>
      <main className="max-w-6xl mx-auto px-6 pt-14 pb-24">
        <Suspense fallback={<p className="text-bark/50">Loading…</p>}>
          <BookingForm />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
