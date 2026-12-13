import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Bookmark,
  Check,
  Radio,
  Share2,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import type { BlogArticle } from '../types/heritage';

interface ArticleModalProps {
  article: BlogArticle;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
}

export function ArticleModal({
  article,
  isSaved,
  onToggleSave,
  onClose,
}: ArticleModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [onClose]);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setScrollProgress(100);
      return;
    }
    setScrollProgress(Math.min(100, Math.round((el.scrollTop / maxScroll) * 100)));
  };

  const handleToggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSpeechError("La lecture vocale n'est pas prise en charge par ce navigateur.");
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    setSpeechError(null);
    window.speechSynthesis.cancel();

    const fullNarrative = [
      article.title,
      article.subtitle,
      ...article.sections.flatMap((s) => [s.heading, ...s.paragraphs]),
    ].join('. ');

    const utterance = new SpeechSynthesisUtterance(fullNarrative);
    utterance.lang = 'fr-FR';
    utterance.rate = 0.98;

    const voices = window.speechSynthesis.getVoices();
    const frenchVoice = voices.find((v) => v.lang.toLowerCase().startsWith('fr'));
    if (frenchVoice) {
      utterance.voice = frenchVoice;
    }

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => {
      setIsSpeaking(false);
      setSpeechError('Impossible de démarrer la synthèse vocale sur cet appareil.');
    };

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopyShareLink = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?article=${encodeURIComponent(
      article.slug
    )}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-0 sm:p-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-full w-full max-w-5xl flex-col overflow-hidden bg-white sm:max-h-[92vh] sm:rounded-xl sm:border sm:border-slate-200 sm:shadow-2xl"
      >
        {/* Top Modal Utility Bar + Reading Progress */}
        <div className="relative border-b border-slate-200 bg-white px-4 py-3 sm:px-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-2 text-xs text-slate-500">
              <span className="font-mono font-medium text-[#1E3A8A] tabular-nums">
                {article.accessionCode}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{article.category}</span>
              <span className="hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="hidden sm:inline font-mono tabular-nums">{article.readTime}</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onToggleSave(article.id)}
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors cursor-pointer ${
                  isSaved
                    ? 'border-[#1E3A8A] bg-[#1E3A8A]/5 text-[#1E3A8A]'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{isSaved ? 'Enregistré' : 'Enregistrer'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
              >
                {copiedLink ? (
                  <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                ) : (
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">
                  {copiedLink ? 'Lien copié' : 'Partager'}
                </span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer l'article"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Reading Depth Progress Bar */}
          <div
            className="absolute bottom-0 left-0 h-[2px] bg-[#1E3A8A] transition-[width] duration-100"
            style={{ width: `${scrollProgress}%` }}
            aria-hidden="true"
          />
        </div>

        {/* Scrollable Editorial Monograph Canvas */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto px-4 py-8 sm:px-10 sm:py-10"
        >
          <article className="mx-auto max-w-4xl">
            {/* Article Header */}
            <header className="border-b border-slate-200 pb-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span>{article.category}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={article.publishedIso}>{article.publishedAt}</time>
                <span aria-hidden="true">·</span>
                <span>Par {article.author}</span>
              </div>

              <h1
                id="article-modal-title"
                className="mt-4 font-serif text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl lg:text-[2.6rem]"
              >
                {article.title}
              </h1>

              <p className="mt-4 text-lg leading-relaxed text-slate-600">{article.subtitle}</p>

              {/* Radio Voice Narration Bar */}
              <div className="mt-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#1E3A8A]">
                    <Radio className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Chronique sonore · {article.author}
                    </p>
                    <p className="text-xs text-slate-500">
                      Lecture vocale intégrale · Durée estimée{' '}
                      <span className="font-mono tabular-nums">{article.radioDuration}</span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleToggleSpeech}
                  className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSpeaking
                      ? 'bg-slate-900 text-white hover:bg-slate-800'
                      : 'bg-[#1E3A8A] text-white hover:bg-[#172554]'
                  }`}
                >
                  {isSpeaking ? (
                    <>
                      <Square className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Arrêter l'écoute</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Écouter la chronique</span>
                    </>
                  )}
                </button>
              </div>
              {speechError && (
                <p className="mt-2 text-xs text-amber-800">{speechError}</p>
              )}
            </header>

            {/* Cover Photography */}
            {article.coverImage && (
              <figure className="my-8">
                <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                {article.coverCaption && (
                  <figcaption className="mt-2.5 font-serif text-xs italic text-slate-500">
                    {article.coverCaption}
                  </figcaption>
                )}
              </figure>
            )}

            {/* Asymmetric 2-Column Editorial Narrative (70% Narrative / 30% Margin Notes) */}
            <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8 space-y-8">
                {article.sections.map((section, idx) => (
                  <section key={section.heading}>
                    <h2 className="font-serif text-xl font-semibold text-slate-900 sm:text-2xl">
                      {section.heading}
                    </h2>
                    <div className="mt-4 space-y-4">
                      {section.paragraphs.map((paragraph, pIdx) => (
                        <p
                          key={`${idx}-${pIdx}`}
                          className={`text-base leading-[1.78] text-slate-700 ${
                            idx === 0 && pIdx === 0 ? 'drop-cap' : ''
                          }`}
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}

                {/* Editorial Pull Quote (clean top/bottom hairline dividers, no left bar) */}
                <blockquote className="my-8 border-y border-slate-200 py-6 text-center">
                  <p className="font-serif text-xl italic leading-relaxed text-slate-900 sm:text-2xl">
                    « {article.pullQuote} »
                  </p>
                  <footer className="mt-3 text-xs font-medium uppercase tracking-wider text-slate-500">
                    {article.author} · {article.authorRole}
                  </footer>
                </blockquote>
              </div>

              {/* Margin Notes & Archival Metadata Rail */}
              <aside className="lg:col-span-4 space-y-6">
                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Notes de rédaction
                  </h3>
                  <div className="mt-3 space-y-4 divide-y divide-slate-200">
                    {article.sections
                      .filter((s) => s.marginNote)
                      .map((s) => (
                        <p key={s.heading} className="pt-3 first:pt-0 text-xs leading-relaxed text-slate-600">
                          {s.marginNote}
                        </p>
                      ))}
                    {article.sections.every((s) => !s.marginNote) && (
                      <p className="text-xs leading-relaxed text-slate-600">
                        Chronique documentaire rédigée pour la conservation du patrimoine culturel de Lissasfa, Casablanca.
                      </p>
                    )}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Indexation thématique
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                    {article.seoKeywords.join(' · ')}
                  </p>
                </div>
              </aside>
            </div>
          </article>
        </div>
      </motion.div>
    </div>
  );
}
