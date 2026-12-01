import {useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {Check, Copy, MessageCircle, Send} from 'lucide-react';
import {OrnamentalDivider} from './OrnamentalDivider';

interface RsvpConfig {
  backendMode: string;
  whatsappNumberConfigured: boolean;
  whatsappNumber: string | null;
}

interface SubmittedWishes {
  id: string;
  message: string;
  submittedAt: string;
}

export function RsvpSection() {
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedWishes | null>(null);
  const [copied, setCopied] = useState(false);

  const [config, setConfig] = useState<RsvpConfig>(() => {
    const clientNumber = (import.meta.env.VITE_FAMILY_WHATSAPP_NUMBER as string | undefined)?.replace(
      /\D/g,
      '',
    );
    return {
      backendMode: 'local-server',
      whatsappNumberConfigured: Boolean(clientNumber && clientNumber.length >= 8),
      whatsappNumber: clientNumber && clientNumber.length >= 8 ? clientNumber : null,
    };
  });

  useEffect(() => {
    fetch('/api/rsvp/config')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: RsvpConfig | null) => {
        if (data) {
          setConfig((prev) => ({
            backendMode: data.backendMode || prev.backendMode,
            whatsappNumberConfigured:
              data.whatsappNumberConfigured || prev.whatsappNumberConfigured,
            whatsappNumber: data.whatsappNumber || prev.whatsappNumber,
          }));
        }
      })
      .catch(() => {
        // Ignore if running in static preview without backend
      });
  }, []);

  const endpoint =
    (import.meta.env.VITE_RSVP_ENDPOINT as string | undefined)?.trim() || '/api/rsvp';

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setErrorMessage(null);

  const trimmedMessage = message.trim();

  if (trimmedMessage.length < 2) {
    setErrorMessage(
      'Please write your wishes & blessings for Kanishka & Rachit.',
    );
    return;
  }

  if (!config.whatsappNumber) {
    setErrorMessage('WhatsApp number is not configured. Please try again later.');
    return;
  }

  setIsSubmitting(true);

  // Open WhatsApp tab immediately to avoid popup blocking
  const whatsappTab = window.open('about:blank', '_blank');

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: trimmedMessage,
      }),
    });

    const payload = await response.json().catch(() => ({}));

    if (!response.ok || !payload.success) {
      throw new Error(
        payload.error || 'Unable to send your wishes right now.',
      );
    }

    const record: SubmittedWishes = {
      id: payload.record.id,
      message: trimmedMessage,
      submittedAt: payload.record.submittedAt,
    };

    setSubmittedRecord(record);

    const whatsappMessage = buildShareText(record);

    // Redirect directly to the family's WhatsApp chat
    if (whatsappTab) {
      whatsappTab.location.href =
        `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
          whatsappMessage,
        )}`;
    }
  } catch (err) {
    whatsappTab?.close();

    setErrorMessage(
      err instanceof Error
        ? err.message
        : 'Unable to send your wishes. Please try again.',
    );
  } finally {
    setIsSubmitting(false);
  }
};

  const buildShareText = (rec: SubmittedWishes) =>
    `Namaste! Warm Wishes & Blessings for Kanishka & Rachit's Wedding (11 December 2026):\n\n${rec.message}`;

  const handleCopyWishes = async () => {
    if (!submittedRecord) return;
    try {
      await navigator.clipboard.writeText(buildShareText(submittedRecord));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <section
      id="rsvp"
      className="relative py-14 sm:py-24 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-2xl mx-auto relative z-20">
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.75}}
          className="text-center mb-10"
        >
          <p className="font-sans-clean text-xs uppercase tracking-[0.28em] text-[#EBD08A]/85">
            Kindly Respond
          </p>
          <h2 className="font-serif-royal text-3xl sm:text-5xl font-semibold text-gold-foil mt-2">
            Will You Join Us in Celebrating?
          </h2>
          <p className="font-sans-clean text-sm text-[#FAF4EA]/75 mt-2">
            Your presence and blessings mean the world to the Vaid &amp; Koolwal families.
          </p>
        </motion.div>

        <motion.div
          initial={{opacity: 0, y: 22}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.75}}
          className="rounded-3xl border border-[#C89B3C]/50 bg-gradient-to-b from-[#450D1C]/92 to-[#28060F]/98 p-6 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
        >
          {submittedRecord ? (
            <div className="text-center py-4 space-y-5">
              <div className="w-14 h-14 rounded-full bg-gold-foil text-[#2D0912] flex items-center justify-center mx-auto shadow-lg">
                <Check className="w-7 h-7" />
              </div>

              <div>
                <h3 className="font-serif-royal text-3xl font-bold text-[#F6E3AC]">
                  Thank You for Your Blessings
                </h3>
                <p className="font-sans-clean text-sm text-[#FAF4EA]/85 mt-2 max-w-md mx-auto italic">
                  &ldquo;{submittedRecord.message}&rdquo;
                </p>
              </div>

              <div className="pt-3 border-t border-[#C89B3C]/25 flex flex-col items-center gap-3">
                {config.whatsappNumberConfigured && config.whatsappNumber ? (
                  <a
                    href={`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
                      buildShareText(submittedRecord),
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] px-6 py-3 rounded-full btn-gold-shimmer text-[#2D0912] text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 shadow-lg"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send Wishes via WhatsApp
                  </a>
                ) : (
                  <p className="text-xs text-[#D9A79C] max-w-md leading-relaxed">
                    WhatsApp direct-send activates once the family&apos;s WhatsApp number is supplied in
                    the configuration.
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyWishes}
                    className="min-h-[44px] px-4 py-2 rounded-full border border-[#C89B3C]/45 text-[#EBD08A] hover:bg-[#3B0B17] text-xs font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied Wishes' : 'Copy Wishes Message'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRecord(null);
                      setMessage('');
                    }}
                    className="min-h-[44px] px-4 py-2 rounded-full text-xs text-[#FAF4EA]/75 hover:text-[#EBD08A] underline underline-offset-4 cursor-pointer"
                  >
                    Send Another Blessing
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div>
                <label
                  htmlFor="rsvp-message"
                  className="block font-sans-clean text-xs uppercase tracking-[0.2em] text-[#EBD08A] mb-2"
                >
                  Wishes &amp; Blessings
                </label>
                <textarea
                  id="rsvp-message"
                  required
                  rows={4}
                  maxLength={600}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your warm wishes and blessings for Kanishka & Rachit..."
                  className="w-full px-4 py-3 rounded-xl bg-[#24060D]/90 border border-[#C89B3C]/40 text-[#FAF4EA] placeholder-[#FAF4EA]/40 text-sm focus:outline-none focus:border-[#EBD08A] focus:ring-1 focus:ring-[#EBD08A] resize-none"
                />
              </div>

              {errorMessage && (
                <p
                  role="alert"
                  className="text-xs sm:text-sm text-[#FFB4B4] bg-[#5C1327]/70 border border-[#FFB4B4]/40 rounded-lg px-4 py-2.5"
                >
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[52px] px-6 py-3.5 rounded-full btn-gold-shimmer text-[#2D0912] text-sm font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2.5 shadow-[0_12px_30px_rgba(200,155,60,0.3)] disabled:opacity-60 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? 'Sending Wishes…' : 'Send Wishes & Blessings'}</span>
              </button>
            </form>
          )}
        </motion.div>

        <OrnamentalDivider variant="lotus" className="mt-14" />
      </div>
    </section>
  );
}
