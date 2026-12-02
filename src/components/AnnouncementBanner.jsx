import React, { useState, useEffect } from 'react';
import { Flame, Clock, ArrowLeft } from 'lucide-react';
import partizanIlLogo from '../assets/partizan-il-logo.webp';
import { LINKS } from '../routes';

// תאריך ושעת פתיחת השרת הישראלי: 3 בדצמבר 2026 בשעה 20:00 (שעון ישראל)
const TARGET_DATE = new Date('2026-12-03T20:00:00+02:00').getTime();

function getIsraelDateKey(date) {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Jerusalem',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(date);
  } catch {
    return '';
  }
}

function getLaunchState() {
  const nowDate = new Date();
  const now = nowDate.getTime();
  const diff = Math.max(0, TARGET_DATE - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / 1000 / 60) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  const todayKey = getIsraelDateKey(nowDate);
  let phase = 'upcoming';
  if (diff === 0) {
    phase = 'live';
  } else if (todayKey === '2026-12-03') {
    phase = 'today';
  } else if (todayKey === '2026-12-02') {
    phase = 'tomorrow';
  }

  return { days, hours, minutes, seconds, isLiveNow: diff === 0, phase };
}

export default function AnnouncementBanner({ onActionClick }) {
  const [launchState, setLaunchState] = useState(getLaunchState);

  useEffect(() => {
    const interval = setInterval(() => {
      setLaunchState(getLaunchState());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const badgeLabel =
    launchState.phase === 'live'
      ? 'פתוח עכשיו!'
      : launchState.phase === 'today'
      ? 'היום · 20:00'
      : launchState.phase === 'tomorrow'
      ? 'מחר · 20:00'
      : '03.12 · 20:00';

  const heroTitle =
    launchState.phase === 'live'
      ? 'השרת פתוח עכשיו!'
      : launchState.phase === 'today'
      ? 'זה קורה היום!'
      : 'זה קורה מחר!';

  const timingPhrase =
    launchState.phase === 'today'
      ? 'היום בשעה 20:00'
      : launchState.phase === 'tomorrow'
      ? 'מחר בשעה 20:00'
      : 'ב־3 בדצמבר בשעה 20:00';

  return (
    <section
      aria-label="הכרזה על פתיחת השרת הישראלי PartizaN-IL"
      className="w-full mb-6 relative group"
    >
      {/* הילה חיצונית כחול-תכלת בסגנון PartizaN-IL */}
      <div
        className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-600/45 via-sky-400/50 to-cyan-500/45 blur-xl opacity-75 group-hover:opacity-100 transition duration-700 pointer-events-none"
        aria-hidden="true"
      />

      {/* כרטיס ראשי */}
      <div className="relative rounded-2xl overflow-hidden il-announcement-card border border-sky-400/50 shadow-[0_15px_45px_rgba(0,0,0,0.8)]">
        {/* פס ניאון עליון כחול-לבן */}
        <div className="h-1 w-full bg-gradient-to-r from-blue-500 via-sky-200 to-blue-500" />

        {/* באנר ויזואלי עם תמונת השרת הישראלי */}
        <div className="relative w-full overflow-hidden bg-[#071024] px-4 pt-3.5 pb-4 sm:px-5 sm:pt-4 sm:pb-5">
          {/* שכבת רקע אווירתית מתמונת השרת הישראלי */}
          <img
            src={partizanIlLogo}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center scale-125 blur-lg opacity-50 pointer-events-none select-none"
          />

          {/* שכבות גרדיאנט להדגשה וקריאות */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#081229] via-[#081229]/65 to-[#050b1a]/60 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-l from-blue-950/60 via-transparent to-sky-900/35 pointer-events-none" />

          {/* שורת תגים עליונה */}
          <div className="relative z-10 flex items-center justify-between gap-2 mb-3.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-black/65 backdrop-blur-md border border-sky-400/50 shadow-[0_0_15px_rgba(56,189,248,0.35)]">
              <Clock className="w-3.5 h-3.5 text-sky-300" />
              <span className="text-xs font-extrabold text-white tracking-wide">
                {badgeLabel}
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-sky-500/20 backdrop-blur-md border border-sky-300/40 text-[11px] font-extrabold text-sky-200 tracking-wider uppercase font-gaming">
              <span>FIVEM ISRAEL</span>
            </div>
          </div>

          {/* כותרת מרכזית + תמונת השרת הישראלי בחדות מלאה */}
          <div className="relative z-10 flex items-center justify-between gap-3.5 sm:gap-4">
            <div className="min-w-0 text-right">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-gradient-to-r from-blue-600/90 to-sky-500/90 text-white text-[11px] font-black tracking-wider uppercase mb-1.5 shadow-[0_0_12px_rgba(56,189,248,0.45)]">
                <Flame className="w-3 h-3 fill-current animate-bounce" />
                <span>GRAND OPENING</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] flex items-center gap-2 leading-tight">
                <span>{heroTitle}</span>
                <span className="inline-block animate-pulse">🔥</span>
              </h2>
              <p
                dir="ltr"
                className="mt-1 text-xs sm:text-sm font-display font-bold tracking-wider text-sky-300 drop-shadow-[0_0_8px_rgba(56,189,248,0.65)] text-right"
              >
                PARTIZAN-IL PUBLIC
              </p>
            </div>

            {/* תמונת השרת הישראלי במסגרת זוהרת */}
            <div className="relative flex-shrink-0">
              <div
                className="absolute -inset-1.5 rounded-2xl bg-gradient-to-tr from-blue-600 via-sky-400 to-white/80 blur-md opacity-60 group-hover:opacity-90 transition duration-500"
                aria-hidden="true"
              />
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-sky-300/75 bg-black shadow-[0_0_24px_rgba(56,189,248,0.5)]">
                <img
                  src={partizanIlLogo}
                  alt="לוגו השרת הישראלי PartizaN-IL"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>

        {/* גוף ההודעה, ספירה לאחור וכפתור הצטרפות */}
        <div className="p-4 sm:p-5 space-y-4 bg-gradient-to-b from-[#081229] via-[#0a1633] to-[#060c1f] relative">
          {/* רשת עדינה ברקע */}
          <div
            className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none"
            aria-hidden="true"
          />

          {/* טקסט ההכרזה */}
          <div className="relative z-10 text-right">
            {launchState.isLiveNow ? (
              <p className="text-base sm:text-lg font-extrabold text-slate-100 leading-9">
                השרת הישראלי של{' '}
                <span
                  dir="ltr"
                  className="inline-block whitespace-nowrap px-2 py-0.5 mx-0.5 leading-snug rounded-md bg-gradient-to-r from-blue-600/35 to-sky-500/35 border border-sky-400/50 text-sky-200 font-display font-bold tracking-wide align-middle"
                >
                  PartizaN-IL
                </span>{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-white to-cyan-300">
                  פתוח עכשיו!
                </span>{' '}
                בואו לשחק!
              </p>
            ) : (
              <p className="text-base sm:text-lg font-extrabold text-slate-100 leading-9">
                <span className="whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-white to-blue-300 underline decoration-sky-400/60 decoration-2 underline-offset-4">
                  {timingPhrase}
                </span>{' '}
                נפתח השרת הישראלי של{' '}
                <span
                  dir="ltr"
                  className="inline-block whitespace-nowrap px-2 py-0.5 mx-0.5 leading-snug rounded-md bg-gradient-to-r from-blue-600/35 to-sky-500/35 border border-sky-400/50 text-sky-200 font-display font-bold tracking-wide align-middle"
                >
                  PartizaN-IL
                </span>
                !
              </p>
            )}
          </div>

          {/* טיימר ספירה לאחור לפתיחת השרת ב-20:00 */}
          {!launchState.isLiveNow && (
            <div
              className={`relative z-10 grid ${
                launchState.days > 0 ? 'grid-cols-4' : 'grid-cols-3'
              } gap-2 pt-1`}
              dir="ltr"
            >
              {launchState.days > 0 && (
                <div className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#050b1c]/90 border border-blue-400/35 shadow-inner">
                  <span className="font-display text-lg sm:text-xl font-black text-blue-300">
                    {String(launchState.days).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] font-bold text-sky-200/75">ימים</span>
                </div>
              )}
              <div className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#050b1c]/90 border border-sky-400/40 shadow-inner">
                <span className="font-display text-lg sm:text-xl font-black text-sky-300">
                  {String(launchState.hours).padStart(2, '0')}
                </span>
                <span className="text-[10px] font-bold text-sky-200/75">שעות</span>
              </div>
              <div className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#050b1c]/90 border border-cyan-400/40 shadow-inner">
                <span className="font-display text-lg sm:text-xl font-black text-cyan-300">
                  {String(launchState.minutes).padStart(2, '0')}
                </span>
                <span className="text-[10px] font-bold text-sky-200/75">דקות</span>
              </div>
              <div className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#050b1c]/90 border border-blue-400/40 shadow-inner">
                <span className="font-display text-lg sm:text-xl font-black text-white">
                  {String(launchState.seconds).padStart(2, '0')}
                </span>
                <span className="text-[10px] font-bold text-sky-200/75">שניות</span>
              </div>
            </div>
          )}

          {/* כפתור הצטרפות מהיר לדיסקורד של השרת הישראלי */}
          <a
            href={LINKS.partizanIl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onActionClick}
            className="relative z-10 w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600/85 via-sky-500/85 to-blue-600/85 hover:from-blue-500 hover:via-sky-400 hover:to-blue-500 border border-sky-200/40 text-white font-extrabold text-sm shadow-[0_0_20px_rgba(56,189,248,0.35)] hover:shadow-[0_0_28px_rgba(56,189,248,0.6)] transition-all active:scale-[0.99]"
          >
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 fill-current flex-shrink-0" viewBox="0 0 24 24">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.893.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
              </svg>
              <span>הצטרפו לדיסקורד של PartizaN-IL</span>
            </span>
            <ArrowLeft className="w-4 h-4 flex-shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
