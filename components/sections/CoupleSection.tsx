'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Heart } from 'lucide-react';

/**
 * Couple portrait: the pencil-sketch photo sits in an arched gold frame.
 * `mix-blend-multiply` lets the sketch's white paper melt into the ivory card,
 * so the drawing looks printed onto the invitation itself.
 */
export default function CoupleSection() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#fdfbf7] px-6 py-24 md:py-32"
    >
      {/* Soft gold dot texture + glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: 'radial-gradient(circle at 20px 20px, #C9A227 1.1px, transparent 1.1px)',
          backgroundSize: '36px 36px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f2d89c]/25 blur-[90px]"
      />

      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="text-xs font-bold uppercase tracking-[0.35em] text-[#C9A227]"
        >
          Two Hearts · One Journey
        </motion.p>

        {/* Arched frame */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 1.4, delay: 0.15, ease: 'easeOut' }}
          className="relative mt-10 w-full max-w-[22rem] sm:max-w-[24rem]"
        >
          {/* outer hairline arch, offset for a layered look */}
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-t-[999px] rounded-b-[1.5rem] border border-[#c9a227]/35 sm:-inset-4"
          />

          <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[1.25rem] border-[1.5px] border-[#c9a227]/70 bg-[#fffdf8] p-2 shadow-[0_30px_70px_rgba(140,106,22,0.18)]">
            <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[0.9rem] border border-[#c9a227]/30 bg-[linear-gradient(180deg,#fffaf0_0%,#fbf4e4_100%)]">
              <img
                src="/couple-sketch.jpeg"
                alt="Thilini and Danusha"
                width={1122}
                height={1402}
                loading="lazy"
                draggable={false}
                className="block h-auto w-full select-none pt-6 mix-blend-multiply [filter:sepia(0.18)_contrast(1.03)]"
              />
              {/* fade the hem of the gown into the card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#fbf4e4] to-transparent"
              />
            </div>
          </div>

          {/* heart medallion on the bottom edge */}
          <div className="absolute -bottom-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-[#c9a227]/50 bg-[#fdfbf7] shadow-[0_6px_16px_rgba(140,106,22,0.18)]">
            <Heart className="h-4 w-4 fill-current text-[#c9a227]" />
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-14 bg-[linear-gradient(180deg,#b38a1f_0%,#8c6a16_100%)] bg-clip-text px-2 pb-2 text-5xl leading-[1.4] text-transparent sm:text-6xl"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          Thilini &amp; Danusha
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-3 flex items-center gap-4 text-[#a67c00]"
        >
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#c9a227] sm:w-16" />
          <span className="text-xs font-semibold uppercase tracking-[0.35em]">18 · 01 · 2027</span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#c9a227] sm:w-16" />
        </motion.div>

        {/* Parents */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-12 flex w-full flex-col items-center gap-5 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:gap-8"
        >
          <div className="text-center sm:text-right">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a67c00] sm:text-xs">
              Beloved daughter of
            </p>
            <p className="mt-2 font-serif text-base tracking-[0.06em] text-[#3a3022] sm:text-xl">
              Mr. &amp; Mrs. Dias
            </p>
          </div>
          {/* divider: small heart on phones, vertical rule on wider screens */}
          <Heart className="h-3 w-3 fill-current text-[#c9a227] sm:hidden" />
          <span className="hidden h-14 w-px bg-gradient-to-b from-transparent via-[#c9a227] to-transparent sm:block" />
          <div className="text-center sm:text-left">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a67c00] sm:text-xs">
              Beloved son of
            </p>
            <p className="mt-2 font-serif text-base tracking-[0.06em] text-[#3a3022] sm:text-xl">
              Mr. &amp; Mrs. Kumarasiri
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
