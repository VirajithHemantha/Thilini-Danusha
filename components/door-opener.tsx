'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface DoorOpenerProps {
  /** Fired the moment the doors start opening — render the page behind now. */
  onOpenStart: () => void;
  /** Fired once the doors have fully swung away and the overlay is gone. */
  onOpenComplete: () => void;
}

const SWING_MS = 2200;

export function DoorOpener({ onOpenStart, onOpenComplete }: DoorOpenerProps) {
  const [opening, setOpening] = useState(false);
  const [gone, setGone] = useState(false);

  // Lock page scroll while the doors are closed / opening.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.classList.add('doors-closed');
    return () => {
      document.body.style.overflow = prev;
      document.documentElement.classList.remove('doors-closed');
    };
  }, []);

  const open = () => {
    if (opening) return;
    setOpening(true);
    onOpenStart();
    window.setTimeout(() => setGone(true), SWING_MS);
  };

  const swing = { duration: SWING_MS / 1000, ease: [0.65, 0, 0.35, 1] as const };

  return (
    <AnimatePresence onExitComplete={onOpenComplete}>
      {!gone && (
        <motion.section
          key="doors"
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeOut' } }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
          onClick={open}
          role="button"
          tabIndex={0}
          aria-label="Open the invitation"
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && open()}
        >
          {/* Surround (visible beside the doors on wide screens) — fades as the doors open */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: opening ? 0 : 1 }}
            transition={{ duration: 1.4, delay: 0.5 }}
            className="absolute inset-0"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: 'url("/download%20(20).jpg")' }}
            />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,250,240,0.35)_0%,rgba(236,220,190,0.75)_70%,rgba(214,190,150,0.9)_100%)]" />
          </motion.div>

          {/* Door frame */}
          <div
            className="relative h-[100svh] w-full"
            style={{ perspective: '2200px' }}
          >
            {/* Light pouring through the opening */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scaleX: 0.02 }}
              animate={opening ? { opacity: [0, 1, 0], scaleX: [0.02, 0.6, 1.6] } : {}}
              transition={{ duration: SWING_MS / 1000, ease: 'easeOut', times: [0, 0.35, 1] }}
              className="pointer-events-none absolute inset-y-0 left-1/2 z-0 w-full -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,244,214,1)_0%,rgba(255,232,180,0.65)_35%,transparent_70%)]"
            />

            {/* Left door — hinged on its outer (left) edge */}
            <motion.div
              initial={{ x: '-6%', opacity: 0 }}
              animate={
                opening
                  ? { rotateY: -108, x: 0, opacity: 1 }
                  : { rotateY: 0, x: 0, opacity: 1 }
              }
              transition={opening ? swing : { duration: 1.1, ease: 'easeOut' }}
              style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
              className="absolute inset-y-0 left-0 z-10 w-1/2 overflow-hidden shadow-[8px_0_30px_rgba(90,60,20,0.25)]"
            >
              <img
                src="/left.png"
                alt=""
                draggable={false}
                className="!h-full !max-w-none w-full select-none object-fill sm:object-cover sm:object-right"
              />
              <motion.div
                aria-hidden="true"
                animate={{ opacity: opening ? 0.45 : 0 }}
                transition={swing}
                className="absolute inset-0 bg-gradient-to-l from-[#5a3c14] to-transparent"
              />
            </motion.div>

            {/* Right door — hinged on its outer (right) edge */}
            <motion.div
              initial={{ x: '6%', opacity: 0 }}
              animate={
                opening
                  ? { rotateY: 108, x: 0, opacity: 1 }
                  : { rotateY: 0, x: 0, opacity: 1 }
              }
              transition={opening ? swing : { duration: 1.1, ease: 'easeOut' }}
              style={{ transformOrigin: 'right center', transformStyle: 'preserve-3d' }}
              className="absolute inset-y-0 right-0 z-10 w-1/2 overflow-hidden shadow-[-8px_0_30px_rgba(90,60,20,0.25)]"
            >
              <img
                src="/right.png"
                alt=""
                draggable={false}
                className="!h-full !max-w-none w-full select-none object-fill sm:object-cover sm:object-left"
              />
              <motion.div
                aria-hidden="true"
                animate={{ opacity: opening ? 0.45 : 0 }}
                transition={swing}
                className="absolute inset-0 bg-gradient-to-r from-[#5a3c14] to-transparent"
              />
            </motion.div>

            {/* Tap prompt over the centre medallion */}
            <AnimatePresence>
              {!opening && (
                <motion.div
                  key="prompt"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.3 } }}
                  transition={{ delay: 1, duration: 1 }}
                  className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center"
                >

                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, duration: 1.1, ease: 'easeOut' }}
                    className="absolute inset-x-0 bottom-[24%] flex flex-col items-center px-4 text-center sm:bottom-[18%]"
                  >
                    <p
                      className="relative text-xs font-bold uppercase tracking-[0.5em] text-[#5a3a0e] [text-shadow:0_0_2px_#fffaf0,0_0_4px_#fffaf0,0_0_8px_#fffaf0,0_0_16px_rgba(255,250,240,0.9)] sm:text-sm"
                      style={{ fontFamily: 'var(--font-cormorant)' }}
                    >
                      The Wedding of
                    </p>

                    <h2
                      className="relative -mt-2 -mb-2 whitespace-nowrap bg-[linear-gradient(180deg,#8c5a1a_0%,#6e4210_50%,#4a2a08_100%)] bg-clip-text px-4 pt-4 pb-3 text-[3.1rem] leading-[1.45] text-transparent [filter:drop-shadow(0_0_2px_#fffaf0)_drop-shadow(0_0_4px_#fffaf0)_drop-shadow(0_0_12px_rgba(255,250,240,0.95))] sm:text-7xl"
                      style={{ fontFamily: 'var(--font-script)' }}
                    >
                      Thilini <span className="px-1">&amp;</span> Danusha
                    </h2>

                    <div className="relative mt-1 flex items-center gap-3 text-[#6e4210] [filter:drop-shadow(0_0_4px_#fffaf0)]">
                      <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#6e4210] sm:w-20" />
                      <span className="text-xs">❦</span>
                      <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#6e4210] sm:w-20" />
                    </div>

                    <div className="relative mt-7 sm:mt-8">
                      <motion.span
                        aria-hidden="true"
                        animate={{ opacity: [0.4, 0.85, 0.4], scale: [1, 1.12, 1] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute -inset-4 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(243,226,179,0.6)_0%,rgba(212,175,55,0.2)_50%,transparent_72%)] blur-md"
                      />
                      <motion.p
                        animate={{
                          boxShadow: [
                            '0 0 0 0 rgba(243,226,179,0.75), 0 10px 26px rgba(20,10,0,0.5)',
                            '0 0 0 12px rgba(243,226,179,0), 0 10px 26px rgba(20,10,0,0.5)',
                            '0 0 0 0 rgba(243,226,179,0), 0 10px 26px rgba(20,10,0,0.5)',
                          ],
                        }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                        className="relative rounded-full border border-[#f3e2b3] bg-[linear-gradient(135deg,#4a2f0c_0%,#2e1c08_60%,#1f1306_100%)] px-10 py-3 text-lg font-semibold italic tracking-[0.22em] text-[#f3e2b3] sm:px-12 sm:text-xl"
                        style={{ fontFamily: 'var(--font-cormorant)' }}
                      >
                        <span aria-hidden="true" className="pointer-events-none absolute inset-[3px] rounded-full border border-[#f3e2b3]/30" />
                        Tap to Open
                      </motion.p>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
