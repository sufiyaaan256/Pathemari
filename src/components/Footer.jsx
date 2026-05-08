import { Sailboat } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="container mx-auto px-4 sm:px-6 py-12 shrink-0 relative z-10">
      <div className="border-t border-brand/10 pt-10 flex flex-col md:flex-row justify-between items-center opacity-low gap-6">
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="flex items-center gap-3">
            <Sailboat className="w-4 h-4 text-brand" />
            <span className="text-xs font-black uppercase tracking-[0.3em]">Pathemari v1.0</span>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
            <p>© 2026 Pathemari. All Rights Reserved.</p>
            <span className="hidden md:inline opacity-30">|</span>
            <p>Created by <a href="https://sufiyansalaam.com" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">Sufiyan Salam</a></p>
          </div>
        </div>
        <div className="flex gap-2">
          {[1,2,3,4,5].map(i => <div key={i} className={`w-1 h-1 rounded-full bg-brand opacity-${i*20}`} />)}
        </div>
      </div>
    </footer>
  );
}
