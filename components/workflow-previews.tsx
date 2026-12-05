import { AudioLines, CalendarDays, Check, CheckCircle2, ClipboardList, FileText, Mic, Pill, Plus, UserRound } from 'lucide-react';

const wave = [14, 23, 17, 30, 20, 34, 25, 17, 28, 36, 22, 30, 18, 32, 21, 27, 15, 25, 19, 31, 17, 24, 14, 27];

const frame = 'overflow-hidden rounded-xl border border-[#E2E8E1] bg-white shadow-[0_12px_32px_rgba(24,61,53,.08)]';
const muted = 'text-[#7B887F]';

function AppBar({ section }: { section: string }) {
  return <div className="flex items-center justify-between border-b border-[#EEF1ED] px-3 py-2.5">
    <div className="flex items-center gap-2"><span className="grid h-6 w-6 place-items-center rounded-md bg-[#183D35] text-white"><AudioLines size={14}/></span><span className="text-[10px] font-bold tracking-tight text-[#293A30]">shravan<span className="text-[#71977A]">.</span></span></div>
    <span className="text-[9px] font-medium text-[#7B887F]">{section}</span>
  </div>;
}

export function RecordingPreview() {
  return <div className={frame}>
    <AppBar section="New consultation"/>
    <div className="p-3">
      <div className="mb-3 flex items-center gap-2 rounded-lg bg-[#FAFBF8] p-2.5">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-[#EDF3EE] text-[#183D35]"><UserRound size={14}/></span>
        <div><p className="text-[10px] font-semibold text-[#293A30]">Demo Patient</p><p className={`text-[9px] ${muted}`}>General consultation · Sample</p></div>
        <span className="ml-auto rounded-full bg-white px-2 py-1 text-[8px] font-medium text-[#68806D]">Hindi + English</span>
      </div>
      <div className="rounded-lg border border-[#E7ECE6] p-3">
        <div className="flex items-center justify-between"><span className="flex items-center gap-1.5 text-[10px] font-semibold text-[#34463B]"><Mic size={13} className="text-[#688F72]"/> Ready to record</span><span className={`text-[9px] ${muted}`}>00:00</span></div>
        <div className="mt-2 flex h-8 items-center justify-center gap-[3px] rounded-md bg-[#F4F7F3]">{wave.map((height, i) => <span key={i} className="w-[3px] rounded-full bg-[#8AAD90]" style={{height: `${height * .65}px`}}/>)}</div>
        <div className="mt-2 flex items-center justify-between"><span className={`text-[9px] ${muted}`}>Microphone ready</span><span className="rounded-md bg-[#183D35] px-2.5 py-1 text-[9px] font-semibold text-white">Start recording</span></div>
      </div>
    </div>
  </div>;
}

export function NotesPreview() {
  return <div className={frame}>
    <AppBar section="Review notes"/>
    <div className="p-3">
      <div className="mb-2 flex items-center justify-between"><div><p className="text-[10px] font-semibold text-[#293A30]">Demo Patient</p><p className={`text-[9px] ${muted}`}>Clinical notes · Draft</p></div><span className="rounded-md bg-[#EDF3EE] px-2 py-1 text-[8px] font-semibold text-[#55775E]">Review</span></div>
      <div className="space-y-2 rounded-lg border border-[#E7ECE6] p-2.5">
        {[['Chief complaint', 'Recurring evening headache'], ['History of present illness', 'Intermittent for approximately one week'], ['Assessment', 'To be reviewed by clinician']].map(([label, value]) => <div key={label} className="rounded-md bg-[#FAFBF8] px-2.5 py-1.5"><p className={`text-[8px] font-medium ${muted}`}>{label}</p><p className="mt-0.5 text-[9px] font-medium text-[#34463B]">{value}</p></div>)}
        <div className="flex items-center justify-between pt-0.5"><span className="flex items-center gap-1 text-[9px] font-medium text-[#68806D]"><ClipboardList size={11}/> Doctor reviews each field</span><span className="rounded-md bg-[#183D35] px-2 py-1 text-[8px] font-semibold text-white">Save draft</span></div>
      </div>
    </div>
  </div>;
}

export function PrescriptionPreview() {
  return <div className={frame}>
    <AppBar section="Prescription"/>
    <div className="p-3">
      <div className="overflow-hidden rounded-lg border border-[#E7ECE6]">
        <div className="flex items-center justify-between bg-[#183D35] px-3 py-2 text-white"><div><p className="text-[10px] font-bold">Prescription draft</p><p className="text-[8px] text-white/70">Demo Patient · Sample</p></div><FileText size={15}/></div>
        <div className="space-y-2 p-2.5">
          <div className="rounded-md bg-[#FAFBF8] p-2"><p className={`text-[8px] font-medium ${muted}`}>Clinical summary</p><p className="mt-0.5 text-[9px] text-[#34463B]">Recurring evening headache</p></div>
          <div className="rounded-md border border-dashed border-[#DDE6DD] p-2"><div className="flex items-center gap-1 text-[9px] font-semibold text-[#34463B]"><Pill size={11}/> Medication details</div><p className={`mt-1 text-[8px] leading-4 ${muted}`}>Medicine, dosage and instructions are entered and verified by the doctor.</p><span className="mt-1 inline-flex items-center gap-1 text-[8px] font-medium text-[#68806D]"><Plus size={10}/> Add medicine</span></div>
          <div className="flex items-center justify-between border-t border-[#EEF1ED] pt-2"><span className="flex items-center gap-1 text-[8px] text-[#7B887F]"><CalendarDays size={10}/> Follow-up as advised</span><span className="flex items-center gap-1 text-[8px] font-medium text-[#55775E]"><CheckCircle2 size={11}/> Doctor approval</span></div>
        </div>
      </div>
      <p className="mt-2 flex items-center gap-1 text-[8px] text-[#89958D]"><Check size={10} className="text-[#71977A]"/> Review every field before issuing</p>
    </div>
  </div>;
}
