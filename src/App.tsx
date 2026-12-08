import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Send } from 'lucide-react';

const TELEGRAM_INVITE_URL = 'https://t.me/+YLQOVbrtAPM2NTBl';
const DISCLAIMER_URL = 'https://telegra.ph/Disclaimer-11-25-17';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

const HIGHLIGHTS = [
  'Structured market setups & genuine chart observations',
  'Clear Tamil-language price action & structure study',
  'Risk-first discipline — educational updates only, no hype',
];

export default function App() {
  const [avatarFailed, setAvatarFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="min-h-screen chart-grid-bg text-[#F1F5F9] flex flex-col">
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-8">
        <motion.section
          aria-label="Official Telegram Channel Invite"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[468px] rounded-[20px] bg-[#11151C]/95 border border-white/[0.08] px-6 sm:px-9 py-9 sm:py-11 shadow-[0_24px_64px_rgba(0,0,0,0.55)]"
        >
          {/* Channel Avatar */}
          <div className="flex justify-center">
            <div className="w-[104px] h-[104px] rounded-full overflow-hidden ring-2 ring-white/15 bg-[#0B0D10] flex items-center justify-center">
              {!avatarFailed ? (
                <img
                  src="/assets/channel-avatar.jpg"
                  alt="BFSS TAMIL Official Channel Emblem"
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#1A160B] to-[#0B0D10] text-[#E6BE52] font-bold tracking-tight text-sm">
                  <span>BFSS</span>
                  <span className="text-[11px] font-semibold tracking-wider">TAMIL</span>
                </div>
              )}
            </div>
          </div>

          {/* Channel Title & Unboxed Metadata */}
          <div className="mt-6 text-center">
            <h1 className="text-[28px] sm:text-[31px] font-bold tracking-tight text-white leading-tight text-balance">
              BFSS TAMIL
            </h1>
            <p className="mt-2.5 text-[13.5px] text-[#98A4B3] tracking-[0.01em] flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
              <span>
                <span className="font-mono tabular-nums font-medium text-[#D8E1EB]">
                  12,172
                </span>{' '}
                subscribers
              </span>
              <span aria-hidden="true" className="text-[#526071]">
                ·
              </span>
              <span>Telegram Community</span>
              <span aria-hidden="true" className="text-[#526071]">
                ·
              </span>
              <span className="font-mono tabular-nums">18+</span>
            </p>
          </div>

          {/* Hairline Divider */}
          <div className="my-7 h-px w-full bg-white/[0.08]" />

          {/* Clean Value Highlights */}
          <ul className="space-y-3.5 text-[14.5px] leading-relaxed text-[#DCE4EE]">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check
                  className="w-[17px] h-[17px] text-[#35A7E8] shrink-0 mt-[3px]"
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Primary Telegram Action */}
          <div className="mt-8">
            <a
              href={TELEGRAM_INVITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                if (typeof window.fbq === 'function') {
                  window.fbq('track', 'Lead', {
                    content_name: 'BFSS TAMIL Telegram Channel',
                  });
                }
              }}
              className="group w-full min-h-[52px] px-6 py-3.5 rounded-full bg-[#1F93D6] hover:bg-[#1982BF] active:scale-[0.99] text-white font-semibold text-[15px] tracking-[0.01em] inline-flex items-center justify-center gap-2.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#11151C] focus-visible:ring-[#35A7E8]"
            >
              <Send className="w-[17px] h-[17px] shrink-0" strokeWidth={2} aria-hidden="true" />
              <span className="whitespace-nowrap">Join Channel on Telegram</span>
              <ArrowRight
                className="w-[17px] h-[17px] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                strokeWidth={2}
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Quiet Sub-CTA Metadata */}
          <div className="mt-4 text-center">
            <p className="text-[12px] text-[#7D8A9B] flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1">
              <span>Direct official invite</span>
              <span aria-hidden="true">·</span>
              <span>Free to view</span>
              <span aria-hidden="true">·</span>
              <a
                href={DISCLAIMER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#94A3B8] hover:text-white underline underline-offset-4 decoration-white/20 hover:decoration-white/60 transition-colors"
              >
                Read risk notice
              </a>
            </p>
          </div>
        </motion.section>
      </main>
    </div>
  );
}
