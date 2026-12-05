'use client';
import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, LoaderCircle } from 'lucide-react';

export function DemoForm() {
  const [status, setStatus] = useState<'idle'|'sending'|'success'|'error'>('idle');
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setStatus('sending');
    const form = e.currentTarget; const data = Object.fromEntries(new FormData(form).entries());
    try {
      const endpoint = process.env.NEXT_PUBLIC_DEMO_REQUEST_ENDPOINT;
      if (endpoint) {
        const response = await fetch(endpoint, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) });
        if (!response.ok) throw new Error('Request failed');
      } else {
        const subject = encodeURIComponent('Shravan demo request');
        const body = encodeURIComponent(Object.entries(data).map(([k,v])=>`${k}: ${v}`).join('\n'));
        window.location.href = `mailto:hello@shravan.ai?subject=${subject}&body=${body}`;
      }
      setStatus('success'); form.reset();
    } catch { setStatus('error'); }
  }
  const field = 'mt-1.5 w-full rounded-lg border border-[#DDE5DD] bg-white px-3.5 py-3 text-sm text-[#263A30] outline-none transition placeholder:text-[#A1AAA3] focus:border-[#6E9A7B] focus:ring-3 focus:ring-[#E7F0E8]';
  return <form onSubmit={submit} className="space-y-4">
    <div className="grid gap-4 sm:grid-cols-2"><label className="block text-xs font-semibold text-[#48584E]">Full name *<input className={field} name="name" placeholder="Dr. Priya Sharma" required autoComplete="name"/></label><label className="block text-xs font-semibold text-[#48584E]">Work email *<input className={field} type="email" name="email" placeholder="you@clinic.com" required autoComplete="email"/></label></div>
    <div className="grid gap-4 sm:grid-cols-2"><label className="block text-xs font-semibold text-[#48584E]">Phone number *<input className={field} type="tel" name="phone" placeholder="+91 98765 43210" required autoComplete="tel"/></label><label className="block text-xs font-semibold text-[#48584E]">Medical specialty *<select className={field} name="specialty" required defaultValue=""><option value="" disabled>Select specialty</option><option>General medicine</option><option>Family medicine</option><option>Paediatrics</option><option>Dermatology</option><option>Cardiology</option><option>Orthopaedics</option><option>Gynaecology</option><option>Other</option></select></label></div>
    <div className="grid gap-4 sm:grid-cols-2"><label className="block text-xs font-semibold text-[#48584E]">Clinic / hospital<input className={field} name="clinic" placeholder="Clinic or hospital name"/></label><label className="block text-xs font-semibold text-[#48584E]">City *<input className={field} name="city" placeholder="Patna" required autoComplete="address-level2"/></label></div>
    <label className="flex items-start gap-2.5 text-[11px] leading-relaxed text-[#758178]"><input type="checkbox" required className="mt-0.5 accent-[#183D35]"/> I agree to be contacted by the Shravan team about a product demonstration.</label>
    <button disabled={status==='sending'} className="button-primary w-full disabled:cursor-wait disabled:opacity-70" type="submit">{status==='sending'?<><LoaderCircle size={16} className="animate-spin"/> Sending…</>:<>Request my demo <ArrowRight size={16}/></>}</button>
    {status==='success'&&<p role="status" className="flex items-center gap-2 text-xs text-[#477458]"><CheckCircle2 size={15}/> Your request has been prepared. Our team will be in touch.</p>}
    {status==='error'&&<p role="alert" className="text-xs text-red-700">Something went wrong. Please try again or email us directly.</p>}
    {!process.env.NEXT_PUBLIC_DEMO_REQUEST_ENDPOINT&&<p className="text-[10px] leading-relaxed text-[#98A29B]">Demo requests currently use your email application. Configure a form endpoint before production launch.</p>}
  </form>;
}
