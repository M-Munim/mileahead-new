'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { Loader2, AlertCircle, Star, CheckCircle2, MapPin, MessageCircle } from 'lucide-react';
import logo from '../../../public/magic-track-logo.png';
import { BASE_URL, API_PATHS } from '../../../utils/apiPaths';
import { CHAT_LINK, CHAT_NUMBER_TEXT } from '../../../utils/broadcastText';
import { RATE_TEXT, joinComment } from '../../../utils/feedback';

// Two answers share the rating's comment (1000 characters on the server)
const MAX_ANSWER = 450;
const QUESTIONS = ['quality', 'staff', 'time'];

/** Big tappable stars (the overall rating) or small ones (the quick questions). */
function StarPicker({ value, onChange, label, big = false, names }) {
  const size = big ? 'w-11 h-11' : 'w-7 h-7';
  return (
    <div role="radiogroup" aria-label={label} className="flex items-center gap-1" dir="ltr">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={value === n}
          aria-label={names ? `${n} – ${names[n - 1]}` : `${n}`}
          onClick={() => onChange(value === n && !big ? null : n)}
          className="p-0.5 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--primary)]"
        >
          <Star className={`${size} transition-colors ${n <= (value || 0) ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}

/**
 * The customer's feedback page (opened from the WhatsApp button after the
 * service). The long random token in the URL is the key. One rating per visit.
 */
export default function RatePage() {
  const { token } = useParams();
  const [lang, setLang] = useState('en');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [star, setStar] = useState(0);
  const [answers, setAnswers] = useState({ quality: null, staff: null, time: null });
  const [liked, setLiked] = useState('');
  const [improve, setImprove] = useState('');
  const [formError, setFormError] = useState('');
  const [sending, setSending] = useState(false);
  const [justRated, setJustRated] = useState(false);
  const t = RATE_TEXT[lang];

  // Arabic first for a phone set to Arabic
  useEffect(() => {
    if (typeof navigator !== 'undefined' && /^ar\b/i.test(navigator.language || '')) setLang('ar');
  }, []);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch(`${BASE_URL}${API_PATHS.FEEDBACK.PUBLIC(token)}`, { cache: 'no-store' });
        const body = await res.json().catch(() => ({}));
        if (!alive) return;
        // success: true only from an updated server (an old one answers every address with a greeting)
        if (!res.ok || body.success !== true) setError(res.status === 404 || res.ok ? 'invalid' : body.message || 'invalid');
        else setData(body.data);
      } catch {
        if (alive) setError('offline');
      }
    })();
    return () => { alive = false; };
  }, [token]);

  const submit = async (e) => {
    e.preventDefault();
    if (!star) { setFormError(t.pickStar); return; }
    setFormError('');
    setSending(true);
    try {
      const res = await fetch(`${BASE_URL}${API_PATHS.FEEDBACK.PUBLIC(token)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ star, ...answers, comment: joinComment(liked, improve) }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.success === true) {
        setData(body.data);
        setJustRated(true);
      } else if (res.status === 409) {
        // Rated already (maybe in the app): show what was saved
        const again = await fetch(`${BASE_URL}${API_PATHS.FEEDBACK.PUBLIC(token)}`, { cache: 'no-store' }).then((r) => r.json()).catch(() => null);
        if (again?.data) setData(again.data);
      } else {
        setFormError(body.message || t.offline);
      }
    } catch {
      setFormError(t.offline);
    } finally {
      setSending(false);
    }
  };

  const rating = data?.rating;
  const googleButton = data?.google_review_url && (
    <a
      href={data.google_review_url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex w-full items-center justify-center gap-2 px-4 py-3 text-base font-semibold bg-white border-2 border-[#4285F4] text-[#1a56c4] hover:bg-blue-50"
    >
      <MapPin className="w-5 h-5" aria-hidden="true" /> {t.google}
    </a>
  );

  return (
    <main className="min-h-screen bg-gray-50" dir={t.dir} lang={lang}>
      <header className="bg-[#1f1f1f] border-b-4 border-[var(--primary)]">
        <div className="mx-auto max-w-xl px-4 py-4 flex items-center justify-between gap-3">
          <Image src={logo} alt="Magic Track Car Wash and Auto Care" className="h-12 w-auto" priority />
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="px-3 py-1.5 text-sm font-semibold text-white border border-white/40 hover:bg-white/10"
            lang={lang === 'en' ? 'ar' : 'en'}
          >
            {t.switchTo}
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-xl px-4 py-6 space-y-5">
        {!data && !error && (
          <p className="py-16 text-center text-gray-500"><Loader2 className="w-6 h-6 animate-spin inline" aria-hidden="true" /></p>
        )}

        {error && (
          <div className="bg-white border border-gray-200 p-6 text-center space-y-2">
            <AlertCircle className="w-8 h-8 text-gray-400 mx-auto" aria-hidden="true" />
            <p className="text-gray-800">{error === 'offline' ? t.offline : t.invalid}</p>
            <p className="text-sm text-gray-500">{t.contact} <a href={CHAT_LINK} className="text-[var(--primary-dark)] underline" dir="ltr">{CHAT_NUMBER_TEXT}</a></p>
          </div>
        )}

        {data && data.rated && (
          <section className="bg-white border border-gray-200 p-6 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto" aria-hidden="true" />
            <h1 className="text-xl font-bold text-gray-900">{justRated ? t.thanks : t.alreadyRated}</h1>
            {rating && (
              <div className="flex flex-col items-center gap-1">
                <span className="text-xs text-gray-500">{t.yourRating}</span>
                <span className="inline-flex gap-0.5" dir="ltr" role="img" aria-label={`${rating.star} / 5`}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} className={`w-7 h-7 ${n <= rating.star ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`} aria-hidden="true" />
                  ))}
                </span>
              </div>
            )}
            {justRated && rating && <p className="text-gray-700">{rating.star >= 4 ? t.thanksHigh : t.thanksLow}</p>}
            {googleButton}
            <p className="text-sm font-semibold text-[var(--primary-dark)]">{t.motto}</p>
          </section>
        )}

        {data && !data.rated && (
          <form onSubmit={submit} className="space-y-5" noValidate>
            <section className="bg-white border border-gray-200 p-5">
              <h1 className="text-xl font-bold text-gray-900">{t.title()}</h1>
              {data.customer_name && <p className="mt-1 text-sm font-semibold text-gray-800">{t.hello(data.customer_name)}</p>}
              <p className="mt-1 text-sm text-gray-600">{t.intro}</p>
              <p className="mt-2 text-xs text-gray-500">
                {[`${t.order} #${data.order_number}`, data.services.join(', '), data.plate].filter(Boolean).join(' · ')}
              </p>
            </section>

            <section className="bg-white border border-gray-200 p-5 space-y-2 text-center">
              <h2 className="font-semibold text-gray-900"><span className="text-[var(--primary-dark)]">1.</span> {t.overall}</h2>
              <div className="flex justify-center"><StarPicker value={star} onChange={(n) => { setStar(n); setFormError(''); }} label={t.overall} big names={t.scale.overall} /></div>
              <p className="text-sm text-gray-600 h-5" aria-live="polite">{star ? t.scale.overall[star - 1] : t.tapStar}</p>
            </section>

            {QUESTIONS.map((key, i) => (
              <section key={key} className="bg-white border border-gray-200 p-5 space-y-2">
                <h2 className="font-semibold text-gray-900"><span className="text-[var(--primary-dark)]">{i + 2}.</span> {t[key]}</h2>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <StarPicker value={answers[key]} onChange={(n) => setAnswers((a) => ({ ...a, [key]: n }))} label={t[key]} names={t.scale[key]} />
                  <span className="text-sm text-gray-600" aria-live="polite">{answers[key] ? t.scale[key][answers[key] - 1] : ''}</span>
                </div>
              </section>
            ))}

            {[['liked', liked, setLiked], ['improve', improve, setImprove]].map(([key, value, setValue], i) => (
              <section key={key} className="bg-white border border-gray-200 p-5 space-y-2">
                <label htmlFor={`rate-${key}`} className="font-semibold text-gray-900 block">
                  <span className="text-[var(--primary-dark)]">{i + 5}.</span> {t[key]} <span className="font-normal text-xs text-gray-500">{t.optional}</span>
                </label>
                <textarea
                  id={`rate-${key}`}
                  dir="auto"
                  rows={3}
                  maxLength={MAX_ANSWER}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  className="w-full border border-gray-300 p-3 text-base focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                />
              </section>
            ))}

            {formError && <p className="text-sm text-red-700 bg-red-50 border border-red-200 px-3 py-2" role="alert">{formError}</p>}

            <button
              type="submit"
              disabled={sending}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-base font-semibold bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)] disabled:opacity-60"
            >
              {sending && <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />} {sending ? t.sending : t.send}
            </button>

            {googleButton}

            <section className="text-center space-y-1 px-2">
              <p className="text-sm text-gray-700">{t.closing}</p>
              <p className="text-sm font-semibold text-[var(--primary-dark)]">{t.motto}</p>
            </section>
          </form>
        )}

        <div className="text-center space-y-1 pt-2">
          <a href={CHAT_LINK} className="inline-flex items-center gap-1.5 text-sm text-green-700 hover:underline">
            <MessageCircle className="w-4 h-4" aria-hidden="true" /> {t.contact} <span dir="ltr">{CHAT_NUMBER_TEXT}</span>
          </a>
          <p className="text-xs text-gray-400">Magic Track Car Wash &amp; Auto Care · Point X, Thumama · @magic.track.qa</p>
          <p className="text-[10px] text-gray-400">Powered by One Bridge Technologies</p>
        </div>
      </div>
    </main>
  );
}
