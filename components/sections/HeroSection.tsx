'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Heart, Sparkles } from 'lucide-react';
import { useGuestName } from '@/lib/useGuestName';

export default function HeroSection() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });
  const guest = useGuestName();

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#f6ecdc]"
    >
      {/* Mobile: floral gold frame (portrait artwork fits the phone screen) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.06 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.8, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0 bg-cover bg-center sm:hidden"
        style={{ backgroundImage: 'url("/ac13f94bb606c5933943a9c5350ba0de.jpg")' }}
      />

      {/* Tablet / desktop: flowing ivory silk with a soft central glow */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 2, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0 hidden bg-cover bg-center sm:block"
        style={{ backgroundImage: 'url("/download%20(20).jpg")' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden sm:block"
        style={{
          background:
            'radial-gradient(ellipse 60% 70% at 50% 50%, rgba(255,252,246,0.82) 0%, rgba(255,250,240,0.55) 55%, rgba(246,236,220,0.15) 100%)',
        }}
      />

      {/* Thin gold inset border on desktop to echo the mobile frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 hidden rounded-[2px] border border-[#c9a227]/35 sm:block lg:inset-10"
      >
        <div className="absolute inset-2 border border-[#c9a227]/15" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-4xl flex-col items-center justify-center px-10 py-24 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="flex items-center gap-3 text-[#c9a227]"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#c9a227] sm:w-16" />
          <Heart className="h-4 w-4 fill-current" />
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#c9a227] sm:w-16" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, delay: 0.1 }}
          className="mt-10 font-serif text-5xl font-light leading-tight tracking-[0.08em] text-[#3a3022] sm:text-6xl md:text-7xl lg:text-8xl"
        >
          THILINI <span className="text-[#c9a227]">&amp;</span> DANUSHA
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.25 }}
          className="mt-10 max-w-2xl"
        >
          <div className="text-xs uppercase leading-loose tracking-[0.2em] text-[#8c6a16] sm:text-sm">
            TOGETHER WITH OUR FAMILIES<br/><br/>
            {guest ? (
              <>
                WE CORDIALLY INVITE
                <span className="my-5 block font-serif text-2xl font-bold normal-case tracking-[0.12em] text-[#c9a227] drop-shadow-sm sm:text-3xl">
                  {guest}
                </span>
                TO CELEBRATE OUR SPECIAL DAY WITH US
              </>
            ) : (
              <>REQUEST THE HONOUR OF YOUR PRESENCE AT THE CELEBRATION OF OUR MARRIAGE</>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-12 rounded-3xl border border-[#c9a227]/30 bg-white/70 px-6 py-6 whitespace-nowrap backdrop-blur-md shadow-[0_15px_40px_rgba(201,162,39,0.1)] sm:px-12"
        >
          <div className="flex items-center justify-center gap-4 sm:gap-6 text-[#3a3022]">
            <div className="text-right">
              <p className="text-xs uppercase tracking-[0.2em] text-[#c9a227]">JANUARY</p>
              <p className="mt-1 text-sm tracking-[0.1em] font-medium">MONDAY 18</p>
            </div>
            <div className="h-12 w-px bg-[#c9a227]/30"></div>
            <div className="text-left">
              <p className="text-xs uppercase tracking-[0.2em] text-[#c9a227]">2027</p>
              <p className="mt-1 text-sm tracking-[0.1em] font-medium">AT 11:00 AM</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.55 }}
          className="mt-10 flex items-center gap-3 text-[#c9a227]"
        >
          <Sparkles className="h-4 w-4" />
          <Heart className="h-4 w-4 fill-current" />
          <Sparkles className="h-4 w-4" />
        </motion.div>
      </div>
    </section>
  );
}
