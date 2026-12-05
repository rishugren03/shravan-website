'use client';
import { motion } from 'framer-motion';
import { AudioWaveform, Check, ChevronDown, Clock3, FileText, Mic, MoreHorizontal, Pause, Plus, Sparkles, Stethoscope } from 'lucide-react';

const bars = [16,27,20,34,25,42,30,22,38,48,26,36,18,44,29,20,39,28,46,22,33,16,28,42,24,34,19,38,26,45,20,30,16,36,24,42,18,32,22,39];
export function ProductDemo() {
  return <motion.div initial={{ opacity:0, y:22 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, amount:.2 }} transition={{ duration:.7 }} className="relative mx-auto w-full max-w-[690px]">
    <div className="absolute -inset-5 rounded-[28px] bg-[#DDE9DF]/70 blur-2xl" />
    <div className="relative overflow-hidden rounded-2xl border border-[#DDE5DD] bg-white shadow-[0_28px_90px_rgba(24,61,53,.16)]">
      <div className="flex items-center justify-between border-b border-[#EDF0EC] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#6FA482]"/><span className="text-xs font-semibold text-[#34443C]">Shravan workspace</span></div>
        <div className="flex items-center gap-1.5 text-[10px] text-[#87938B]"><span className="h-1.5 w-1.5 rounded-full bg-[#77A789]"/> Sample patient · Demo data</div>
        <MoreHorizontal size={17} className="text-[#89958D]"/>
      </div>
      <div className="grid md:grid-cols-[.88fr_1.12fr]">
        <div className="border-b border-[#EDF0EC] bg-[#F8FAF7] p-4 sm:p-5 md:border-b-0 md:border-r">
          <div className="mb-5 flex items-center justify-between"><span className="text-[11px] font-semibold uppercase tracking-[.12em] text-[#839087]">Consultation</span><span className="rounded-full bg-[#EAF3EC] px-2.5 py-1 text-[10px] font-semibold text-[#477458]">Sample session</span></div>
          <div className="rounded-xl border border-[#E5EBE5] bg-white p-3.5">
            <div className="mb-3 flex items-center justify-between"><div className="flex items-center gap-2 text-xs font-semibold text-[#33463B]"><span className="grid h-7 w-7 place-items-center rounded-lg bg-[#EAF2EC]"><Mic size={14}/></span> Audio capture</div><span className="text-[10px] text-[#87938B]">02:34</span></div>
            <div className="flex h-12 items-center justify-center gap-[3px] overflow-hidden rounded-lg bg-[#F4F7F3] px-2">{bars.map((h,i)=><motion.span key={i} className="w-[3px] rounded-full bg-[#76A386]" initial={{height:4}} animate={{height:h}} transition={{duration:.45,delay:i*.012,repeat:Infinity,repeatType:'reverse',ease:'easeInOut'}} />)}</div>
            <div className="mt-3 flex items-center justify-between"><span className="text-[10px] text-[#8B968F]">Hindi · English · Hinglish</span><span className="flex items-center gap-1 text-[10px] font-medium text-[#668B72]"><span className="h-1.5 w-1.5 rounded-full bg-[#79A889]"/> Ready to process</span></div>
          </div>
          <div className="mt-3 rounded-xl border border-[#E5EBE5] bg-white p-3.5">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#33463B]"><Clock3 size={14} className="text-[#7B9682]"/> Consultation details</div>
            <div className="space-y-2 text-[11px]"><div className="flex justify-between"><span className="text-[#87938B]">Patient</span><span className="font-medium text-[#435148]">Demo Patient</span></div><div className="flex justify-between"><span className="text-[#87938B]">Visit type</span><span className="font-medium text-[#435148]">General consultation</span></div><div className="flex justify-between"><span className="text-[#87938B]">Language</span><span className="font-medium text-[#435148]">Multilingual</span></div></div>
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-[#EEF4EF] p-3 text-[10px] leading-relaxed text-[#587060]"><Sparkles size={14} className="shrink-0"/> AI-generated content is a draft and requires clinician review.</div>
        </div>
        <div className="p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between"><div><div className="text-[11px] font-semibold uppercase tracking-[.12em] text-[#839087]">Clinical documentation</div><div className="mt-1 text-sm font-semibold text-[#263A30]">Consultation summary</div></div><span className="rounded-md bg-[#EEF5EF] px-2 py-1 text-[10px] font-semibold text-[#588067]">Draft</span></div>
          <div className="space-y-3 text-[11px] leading-relaxed">
            <div><div className="mb-1 font-semibold text-[#30483A]">Chief complaint</div><p className="text-[#68766D]">Recurring headache, primarily during the evening, for approximately one week.</p></div>
            <div className="h-px bg-[#EEF1ED]"/><div><div className="mb-1 font-semibold text-[#30483A]">History of present illness</div><p className="text-[#68766D]">Patient describes intermittent headaches. Additional history and associated symptoms to be confirmed by the clinician.</p></div>
            <div className="h-px bg-[#EEF1ED]"/><div><div className="mb-1 font-semibold text-[#30483A]">Assessment</div><p className="text-[#68766D]">To be completed and verified by the treating doctor.</p></div>
            <div className="h-px bg-[#EEF1ED]"/><div><div className="mb-1 flex items-center gap-1.5 font-semibold text-[#30483A]"><FileText size={13}/> Prescription draft</div><div className="rounded-lg border border-dashed border-[#DCE6DD] bg-[#FAFCFA] p-2.5 text-[#7A887F]">Medication and dosage fields appear here for doctor review.</div></div>
          </div>
          <div className="mt-4 flex items-center justify-between"><span className="text-[10px] text-[#9AA49D]">Illustrative sample · Not medical advice</span><button className="inline-flex items-center gap-1 rounded-lg bg-forest px-3 py-2 text-[10px] font-semibold text-white">Review draft <Check size={12}/></button></div>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-[#EDF0EC] bg-[#FBFCFA] px-4 py-2.5 text-[10px] text-[#89958D]"><span className="flex items-center gap-1.5"><Stethoscope size={12}/> Doctor remains in control</span><span className="flex items-center gap-1">Sample interface <ChevronDown size={11}/></span></div>
    </div>
  </motion.div>;
}
