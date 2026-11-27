import BranchDivider from './BranchDivider';
import { business } from '@/lib/business';

export default function Footer() {
  return (
    <footer className="bg-bark text-paper">
      <div className="max-w-6xl mx-auto px-6 pt-14 pb-10">
        <div className="text-straw w-24 mb-6">
          <BranchDivider />
        </div>
        <div className="grid sm:grid-cols-3 gap-8 text-sm">
          <div>
            <p className="font-display text-2xl mb-3">{business.name}</p>
            {business.address.map((line) => (
              <p key={line} className="text-paper/65">{line}</p>
            ))}
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-straw mb-3">Hours</p>
            {business.hours.map((h) => (
              <p key={h.days} className="text-paper/65">
                {h.days}: {h.time}
              </p>
            ))}
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-straw mb-3">Get in touch</p>
            <p className="text-paper/65">{business.phone}</p>
            <p className="text-paper/65">{business.email}</p>
          </div>
        </div>
        <p className="text-paper/40 text-xs mt-12">
          &copy; {new Date().getFullYear()} {business.name}
        </p>
      </div>
    </footer>
  );
}
