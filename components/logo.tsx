import { AudioLines } from 'lucide-react';

export function Logo({ light = false }: { light?: boolean }) {
  return <a href="#top" className={`inline-flex items-center gap-2.5 ${light ? 'text-white' : 'text-forest'}`} aria-label="Shravan home">
    <span className={`grid h-9 w-9 place-items-center rounded-xl ${light ? 'bg-white/10' : 'bg-forest'}`}>
      <AudioLines size={21} strokeWidth={1.8} className="text-white" />
    </span>
    <span className="text-[23px] font-semibold tracking-[-0.055em]">shravan<span className="text-[#8EB39C]">.</span></span>
  </a>;
}
