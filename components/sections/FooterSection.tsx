'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';



export default function FooterSection() {
  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f9f6f0_100%)] border-t border-[#f2d89c] pt-20 pb-8 text-[#8c7a6b]">

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(201,162,39,0.08),transparent_52%)]" />
      <div className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-[#f2d89c]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-[#c9a227]/10 blur-3xl" />

      <div className="absolute inset-0 opacity-[0.05] mix-blend-multiply pointer-events-none"
        style={{ backgroundImage: `linear-gradient(rgba(201,162,39,1) 1px, transparent 1px), linear-gradient(90deg, rgba(201,162,39,1) 1px, transparent 1px)`, backgroundSize: '60px 60px' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-16 grid grid-cols-1 gap-8">

          {/* Brand/Logo Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col justify-center text-center"
          >
            <div className="mb-5 inline-flex items-center justify-center gap-2 self-center rounded-full border border-[#c9a227]/30 bg-white/60 px-4 py-2 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#c9a227]" />
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#a67c00]">Thank You For Your Blessings</span>
            </div>

            <h2 className="mb-6 font-serif text-5xl font-medium tracking-wide text-[#3a3022] md:text-6xl">
              T <span className="text-3xl text-[#c9a227]">&</span> D
            </h2>
            <p className="mx-auto max-w-xl text-sm font-light leading-relaxed text-[#8c7a6b]">
              We look forward to sharing our joy and celebrating our union surrounded by the people we love most.
            </p>

          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="group relative mb-10 flex w-full items-center justify-center overflow-hidden border-y border-[#c9a227]/15 py-10"
        >
          <div className="absolute inset-0 w-[50%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-[#c9a227]/5 to-transparent -translate-x-full group-hover:animate-[shimmer_3s_infinite]" />

          <p className="font-serif text-3xl md:text-5xl lg:text-6xl text-center font-medium tracking-wide bg-gradient-to-r from-[#8c7a6b]/80 via-[#c9a227] to-[#8c7a6b]/80 text-transparent bg-clip-text">
            A New Chapter Begins
          </p>
        </motion.div>

        <div className="flex flex-col items-center justify-center px-4 text-center">
          <p className="mt-2 font-sans text-xs tracking-wider text-[#a67c00]">
            Want a beautiful wedding website like this? Create yours with{' '}
            <a
              target="_blank"
              rel="noreferrer"
              href="https://wa.me/94707819074"
              className="font-semibold text-[#3a3022] underline decoration-[#c9a227]/60 underline-offset-4 transition-colors hover:text-[#c9a227]"
            >
              invitemint
            </a>
          </p>
        </div>

      </div>
    </footer>
  );
}
