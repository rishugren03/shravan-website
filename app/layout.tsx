import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Shravan — AI Medical Scribe for Indian Doctors',
  description: 'Turn doctor-patient conversations into structured clinical notes and prescription drafts with Shravan, an AI medical scribe designed for multilingual consultations.',
  metadataBase: new URL('https://shravan.example'),
  openGraph: { title: 'Shravan — Be present with your patients.', description: 'Multilingual clinical documentation, made simpler.', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
