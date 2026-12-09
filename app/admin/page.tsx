'use client';

import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Copy, Link as LinkIcon, MessageSquare } from 'lucide-react';
import {
  PREFIXES,
  WEDDING,
  buildInviteLink,
  buildInviteMessage,
  formatDisplayName,
  type Prefix,
} from '@/lib/wedding';

const field =
  'w-full h-14 px-4 rounded-xl border border-[#f2d89c]/60 bg-white/65 text-[#3a3022] outline-none focus:border-[#c9a227] focus:ring-1 focus:ring-[#c9a227] transition-all';

export default function AdminPage() {
  const [prefix, setPrefix] = useState<Prefix>('Mr.');
  const [guestName, setGuestName] = useState('');
  const [baseUrl, setBaseUrl] = useState('');
  // What was used for the current link; cleared when the inputs change so a stale link is never copied
  const [generated, setGenerated] = useState<{ displayName: string; link: string } | null>(null);
  const [toast, setToast] = useState('');
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    setBaseUrl(window.location.origin);
  }, []);

  const displayName = formatDisplayName(prefix, guestName);
  const message = generated ? buildInviteMessage(generated.displayName, generated.link) : '';

  const generateLink = () => {
    if (!displayName || !baseUrl) return;
    setGenerated({ displayName, link: buildInviteLink(baseUrl, displayName) });
  };

  const showToast = (text: string) => {
    setToast(text);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2000);
  };

  const copy = async (text: string, success: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(success);
    } catch {
      showToast('Copy failed. Select the text and copy it manually.');
    }
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#ffffff_0%,#fdfbf7_100%)] p-6 md:p-12 font-sans">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <h1 className="font-serif text-4xl text-[#3a3022] mb-3">Invitation Generator</h1>
          <p className="text-[#8c7a6b]">
            Personalised links and WhatsApp messages for {WEDDING.bride} &amp; {WEDDING.groom}&apos;s wedding
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-[0_15px_40px_rgba(201,162,39,0.1)] border border-[#f2d89c]/40 p-8 md:p-10">
          <form
            className="space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              generateLink();
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6">
              <div>
                <label htmlFor="prefix" className="block text-xs font-bold uppercase tracking-[0.15em] text-[#a67c00] mb-2">
                  Select Prefix
                </label>
                <select
                  id="prefix"
                  value={prefix}
                  onChange={(e) => {
                    setPrefix(e.target.value as Prefix);
                    setGenerated(null);
                  }}
                  className={field}
                >
                  {PREFIXES.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="guest" className="block text-xs font-bold uppercase tracking-[0.15em] text-[#a67c00] mb-2">
                  Guest Name
                </label>
                <input
                  id="guest"
                  type="text"
                  value={guestName}
                  onChange={(e) => {
                    setGuestName(e.target.value);
                    setGenerated(null);
                  }}
                  placeholder="e.g. Sanjaya"
                  autoComplete="off"
                  className={`${field} placeholder-[#d4af37]/50`}
                />
              </div>
            </div>

            {/* Live greeting preview */}
            <div className="rounded-xl bg-[#fdfbf7] border border-dashed border-[#f2d89c] px-5 py-4 text-[#5c4d3c]">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a67c00] mb-1">Greeting preview</p>
              <p className="font-serif text-lg">
                {displayName ? <>Dear {displayName} ❤️</> : <span className="text-[#bfae8f]">Enter a guest name</span>}
              </p>
              {displayName && (
                <p className="mt-1 text-sm text-[#8c7a6b]">
                  On the invitation: &ldquo;We cordially invite <strong>{displayName}</strong> to celebrate our special day with us.&rdquo;
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={!displayName}
              className="w-full h-14 rounded-full bg-[#c9a227] text-white font-bold uppercase tracking-[0.2em] text-sm hover:bg-[#a67c00] transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-[#c9a227]/20"
            >
              Generate Link
            </button>
          </form>

          <div className="mt-10 pt-10 border-t border-[#f2d89c]/30 space-y-8">
            {/* Generated link */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-[0.1em] text-[#3a3022] mb-3 flex items-center gap-2">
                <LinkIcon className="w-4 h-4 text-[#c9a227]" />
                Generated Link
              </h3>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 p-4 rounded-xl bg-[#fdfbf7] border border-[#f2d89c]/40 text-[#5c4d3c] break-all text-sm font-medium">
                  {generated ? (
                    <a href={generated.link} target="_blank" rel="noopener noreferrer" className="underline decoration-[#c9a227]/40 underline-offset-4 hover:text-[#a67c00]">
                      {generated.link}
                    </a>
                  ) : (
                    <span className="text-[#bfae8f]">Click &ldquo;Generate Link&rdquo; to create the guest&apos;s link</span>
                  )}
                </div>
                <button
                  type="button"
                  disabled={!generated}
                  onClick={() => generated && copy(generated.link, 'Link copied!')}
                  className="flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-[#fdfbf7] border border-[#c9a227] text-[#c9a227] hover:bg-[#c9a227] hover:text-white transition-colors font-semibold disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-[#fdfbf7] disabled:hover:text-[#c9a227]"
                >
                  <Copy className="w-5 h-5" />
                  <span>Copy Link Only</span>
                </button>
              </div>
            </div>

            {/* Full message */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-[0.1em] text-[#3a3022] mb-3 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#c9a227]" />
                Full Message
              </h3>
              <div className="p-6 rounded-2xl bg-[#fdfbf7] border border-[#f2d89c]/40 text-[#5c4d3c] text-sm leading-relaxed whitespace-pre-wrap font-medium min-h-[6rem]">
                {message || <span className="text-[#bfae8f]">The WhatsApp message will appear here after generating the link.</span>}
              </div>
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  disabled={!generated}
                  onClick={() => copy(message, 'Message copied!')}
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#c9a227] text-white hover:bg-[#a67c00] transition-colors font-semibold shadow-lg shadow-[#c9a227]/20 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-[#c9a227]"
                >
                  <Copy className="w-5 h-5" />
                  <span>Copy Full Message</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success toast */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full bg-[#3a3022] px-5 py-3 text-sm font-semibold text-white shadow-xl transition-all duration-300 ${
          toast ? 'opacity-100 translate-y-0' : 'pointer-events-none opacity-0 translate-y-3'
        }`}
      >
        <CheckCircle2 className="h-4 w-4 text-[#f2d89c]" />
        {toast}
      </div>
    </div>
  );
}
