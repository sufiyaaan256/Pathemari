import { Sailboat } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="container mx-auto px-4 sm:px-6 py-12 shrink-0 relative z-10">
      <div className="border-t border-brand/10 pt-10 flex flex-col md:flex-row justify-between items-center opacity-low gap-6">
        <div className="flex items-center gap-3">
          <Sailboat className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-widest italic tracking-[0.3em]">Pathemari v2.1 Ultimate</span>
        </div>
        <div className="flex gap-4">
          {[1,2,3,4].map(i => <div key={i} className={`w-1.5 h-1.5 rounded-full bg-brand opacity-${i*20}`} />)}
        </div>
      </div>
    </footer>
  );
}
