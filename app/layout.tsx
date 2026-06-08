import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Fasal Gafoor K | Full Stack Engineer Portfolio',
  description: 'Interactive portfolio of Fasal Gafoor K, an AI-driven Full Stack Software Engineer creating dynamic, scalable solutions.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <body className="bg-[#030205] text-white antialiased selection:bg-orange-500/30 selection:text-orange-200" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
