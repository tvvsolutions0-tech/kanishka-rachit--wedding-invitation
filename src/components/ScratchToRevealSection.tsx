import {useEffect, useRef, useState, useCallback} from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {CalendarPlus, RotateCcw, Sparkles} from 'lucide-react';
import {INVITATION_DETAILS} from '../data/weddingData';
import {OrnamentalDivider} from './OrnamentalDivider';

function traceHeartPath(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.beginPath();
  const topCurveHeight = h * 0.3;
  ctx.moveTo(w / 2, h * 0.24);
  ctx.bezierCurveTo(w / 2, h * 0.14, w * 0.1, h * 0.02, w * 0.06, topCurveHeight);
  ctx.bezierCurveTo(w * 0.02, h * 0.56, w * 0.28, h * 0.76, w / 2, h * 0.94);
  ctx.bezierCurveTo(w * 0.72, h * 0.76, w * 0.98, h * 0.56, w * 0.94, topCurveHeight);
  ctx.bezierCurveTo(w * 0.9, h * 0.02, w / 2, h * 0.14, w / 2, h * 0.24);
  ctx.closePath();
}

export function ScratchToRevealSection() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{x: number; y: number} | null>(null);
  const strokeCounterRef = useRef(0);

  const [isRevealed, setIsRevealed] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);
  const [burstPetals, setBurstPetals] = useState(false);

  const drawFoilLayer = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth || 320;
    const height = canvas.clientHeight || 300;
    canvas.width = width * dpr;
    canvas.height = height * dpr;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    ctx.save();
    traceHeartPath(ctx, width, height);
    ctx.clip();

    // Rich antique gold + rose gold metallic scratch foil gradient
    const foilGrad = ctx.createLinearGradient(0, 0, width, height);
    foilGrad.addColorStop(0, '#A67824');
    foilGrad.addColorStop(0.28, '#EBD08A');
    foilGrad.addColorStop(0.52, '#C89B3C');
    foilGrad.addColorStop(0.76, '#F4DFA2');
    foilGrad.addColorStop(1, '#9E6F1E');
    ctx.fillStyle = foilGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle metallic brushed grain lines
    ctx.strokeStyle = 'rgba(255, 248, 224, 0.14)';
    ctx.lineWidth = 1;
    for (let y = 0; y < height; y += 5) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y + 6);
      ctx.stroke();
    }

    // Inner ornamental heart border
    ctx.save();
    ctx.translate(width * 0.06, height * 0.06);
    ctx.scale(0.88, 0.88);
    traceHeartPath(ctx, width, height);
    ctx.strokeStyle = 'rgba(74, 14, 30, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.stroke();
    ctx.restore();

    // Etched Foil Prompt Text
    ctx.fillStyle = '#3B0B17';
    ctx.textAlign = 'center';
    ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('SCRATCH TO REVEAL', width / 2, height * 0.45);
    ctx.font = 'italic 22px "Cormorant Garamond", serif';
    ctx.fillText('Our Special Day', width / 2, height * 0.56);

    ctx.restore();
  }, []);

  useEffect(() => {
    drawFoilLayer();
  }, [drawFoilLayer]);

  const computeHeartClearedRatio = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext('2d', {willReadFrequently: true});
    if (!ctx) return 0;

    const {width, height} = canvas;
    const imgData = ctx.getImageData(0, 0, width, height).data;

    // Sample every 8th pixel inside central heart region for fast mobile performance
    let totalSampled = 0;
    let cleared = 0;
    const startX = Math.floor(width * 0.12);
    const endX = Math.floor(width * 0.88);
    const startY = Math.floor(height * 0.15);
    const endY = Math.floor(height * 0.88);

    for (let y = startY; y < endY; y += 6) {
      for (let x = startX; x < endX; x += 6) {
        const idx = (y * width + x) * 4;
        const alpha = imgData[idx + 3];
        totalSampled++;
        if (alpha < 30) {
          cleared++;
        }
      }
    }

    return totalSampled === 0 ? 0 : cleared / totalSampled;
  }, []);

  const scratchAt = useCallback(
    (clientX: number, clientY: number) => {
      if (isRevealed) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      ctx.save();
      traceHeartPath(ctx, rect.width, rect.height);
      ctx.clip();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 38;

      ctx.beginPath();
      if (lastPointRef.current) {
        ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      } else {
        ctx.moveTo(x - 0.5, y - 0.5);
      }
      ctx.lineTo(x, y);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(x, y, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      lastPointRef.current = {x, y};
      strokeCounterRef.current += 1;

      if (strokeCounterRef.current % 4 === 0) {
        const ratio = computeHeartClearedRatio();
        const pct = Math.min(100, Math.round((ratio / 0.48) * 100));
        setScratchPercent(pct);

        if (ratio >= 0.45) {
          setIsRevealed(true);
          setBurstPetals(true);
          setScratchPercent(100);
          window.setTimeout(() => setBurstPetals(false), 2600);
        }
      }
    },
    [computeHeartClearedRatio, isRevealed],
  );

  const handleReset = () => {
    setIsRevealed(false);
    setBurstPetals(false);
    setScratchPercent(0);
    strokeCounterRef.current = 0;
    lastPointRef.current = null;
    window.requestAnimationFrame(() => drawFoilLayer());
  };

  const handleDownloadCalendar = () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Kanishka Weds Rachit//Wedding Invitation//EN',
      'BEGIN:VEVENT',
      'UID:kanishka-rachit-wedding-20261211@jaipur',
      'DTSTAMP:20261130T000000Z',
      'DTSTART;TZID=Asia/Kolkata:20261211T201500',
      'DTEND;TZID=Asia/Kolkata:20261212T030000',
      'SUMMARY:Kanishka & Rachit Wedding Celebration',
      'LOCATION:Entertainment Paradise, Peacock Lawn, JLN Marg, Tonk Road, Jaipur',
      'DESCRIPTION:Barat Swagat 8:15 PM · Dinner 8:15 PM · Phere Midnight. Hosted by Vaid & Koolwal Families.',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], {type: 'text/calendar;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Kanishka-Weds-Rachit-11Dec2026.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="save-the-date"
      className="relative py-16 sm:py-24 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-2xl mx-auto text-center relative z-20">
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-40px'}}
          transition={{duration: 0.75}}
        >
          <p className="font-sans-clean text-xs uppercase tracking-[0.28em] text-[#EBD08A]/85">
            Interactive Keepsake
          </p>
          <h2 className="font-serif-royal text-3xl sm:text-5xl font-semibold text-gold-foil mt-2">
            Scratch to Reveal
          </h2>
          <p className="font-sans-clean text-sm text-[#FAF4EA]/75 mt-2">
            Rub the golden heart gently with your finger or cursor to unveil the wedding date.
          </p>
        </motion.div>

        {/* Heart Scratch Stage */}
        <motion.div
          initial={{opacity: 0, scale: 0.94}}
          whileInView={{opacity: 1, scale: 1}}
          viewport={{once: true}}
          transition={{duration: 0.8, delay: 0.1}}
          className="relative w-[300px] h-[280px] sm:w-[350px] sm:h-[325px] mx-auto mt-10 flex items-center justify-center"
        >
          {/* Decorative Heart Backdrop Ring */}
          <svg
            aria-hidden="true"
            viewBox="0 0 350 325"
            className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-[0_18px_40px_rgba(0,0,0,0.55)]"
          >
            <path
              d="M175 78 C175 45, 35 6, 21 97 C7 182, 98 247, 175 305 C252 247, 343 182, 329 97 C315 6, 175 45, 175 78 Z"
              fill="#FAF4EA"
              stroke="#C89B3C"
              strokeWidth="3"
            />
            <path
              d="M175 90 C175 62, 52 27, 40 104 C28 175, 108 232, 175 284 C242 232, 322 175, 310 104 C298 27, 175 62, 175 90 Z"
              fill="none"
              stroke="#C89B3C"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
          </svg>

          {/* Revealed Content Inside the Heart */}
          <div className="relative z-10 w-[76%] -mt-4 flex flex-col items-center justify-center px-3 text-center pointer-events-none select-none">
            <span className="font-sans-clean text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7D1D32]">
              {INVITATION_DETAILS.saveTheDate.title}
            </span>
            <p className="font-script text-[26px] sm:text-[32px] text-[#4A0E1E] mt-1 leading-tight whitespace-nowrap">
              Kanishka &amp; Rachit
            </p>
            <div className="w-12 h-[1px] bg-[#C89B3C] my-1.5" />
            <p className="font-serif-royal text-xl sm:text-2xl font-bold tracking-[0.12em] uppercase text-[#3B0B17] leading-none whitespace-nowrap">
              {INVITATION_DETAILS.saveTheDate.date}
            </p>
          </div>

          {/* Interactive Canvas Scratch Layer */}
          <motion.canvas
            ref={canvasRef}
            aria-label="Heart-shaped scratch area to reveal Save the Date"
            animate={{opacity: isRevealed ? 0 : 1}}
            transition={{duration: 0.65, ease: 'easeOut'}}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              isDrawingRef.current = true;
              lastPointRef.current = null;
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (!isDrawingRef.current) return;
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              isDrawingRef.current = false;
              lastPointRef.current = null;
            }}
            onPointerCancel={() => {
              isDrawingRef.current = false;
              lastPointRef.current = null;
            }}
            className={`absolute inset-0 w-full h-full z-20 touch-none ${
              isRevealed ? 'pointer-events-none' : 'cursor-crosshair'
            }`}
          />

          {/* Celebratory Petal & Gold Burst on Reveal */}
          <AnimatePresence>
            {burstPetals &&
              Array.from({length: 14}, (_, i) => {
                const angle = (i / 14) * Math.PI * 2;
                const distance = 90 + (i % 3) * 35;
                return (
                  <motion.span
                    key={`burst-${i}`}
                    aria-hidden="true"
                    initial={{x: 0, y: 0, scale: 0.3, opacity: 1}}
                    animate={{
                      x: Math.cos(angle) * distance,
                      y: Math.sin(angle) * distance - 18,
                      scale: 1,
                      rotate: i * 45,
                      opacity: 0,
                    }}
                    exit={{opacity: 0}}
                    transition={{duration: 1.4, ease: [0.16, 1, 0.3, 1]}}
                    className="pointer-events-none absolute z-30 w-3 h-4 rounded-full bg-[#C73552] border border-[#EBD08A]/60"
                  />
                );
              })}
          </AnimatePresence>
        </motion.div>

        {/* Progress / Post-Reveal Controls */}
        <div className="mt-7 min-h-[56px] flex flex-col items-center justify-center gap-3">
          {!isRevealed ? (
            <div className="flex flex-col items-center gap-2">
              <p className="text-xs text-[#EBD08A]/75 tracking-wider tabular-nums">
                {scratchPercent > 0
                  ? `Revealing keepsake… ${scratchPercent}%`
                  : 'Touch or drag across the golden heart'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsRevealed(true);
                  setBurstPetals(true);
                  setScratchPercent(100);
                  window.setTimeout(() => setBurstPetals(false), 2600);
                }}
                className="text-xs text-[#D9A79C] underline underline-offset-4 hover:text-[#EBD08A] transition-colors cursor-pointer py-1 px-2"
              >
                Tap to reveal immediately
              </button>
            </div>
          ) : (
            <motion.div
              initial={{opacity: 0, y: 8}}
              animate={{opacity: 1, y: 0}}
              className="flex flex-wrap items-center justify-center gap-3"
            >
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#EBD08A] font-medium">
                <Sparkles className="w-4 h-4" />
                Save the Date Unveiled
              </span>
              <div className="flex items-center gap-3 w-full justify-center mt-1">
                <button
                  type="button"
                  onClick={handleDownloadCalendar}
                  className="min-h-[44px] px-5 py-2.5 rounded-full btn-gold-shimmer text-[#2D0912] text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 shadow-lg cursor-pointer whitespace-nowrap"
                >
                  <CalendarPlus className="w-4 h-4" />
                  Save to Calendar
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[44px] px-4 py-2.5 rounded-full border border-[#C89B3C]/45 text-[#EBD08A] hover:bg-[#3B0B17] text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Scratch Again
                </button>
              </div>
            </motion.div>
          )}
        </div>

        <OrnamentalDivider variant="lotus" className="mt-12" />
      </div>
    </section>
  );
}
