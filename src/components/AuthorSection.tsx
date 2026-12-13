import { useEffect, useState } from 'react';
import { Mic, Square, Volume2 } from 'lucide-react';
import { MEDIA } from '../data/media';

interface AuthorSectionProps {
  onExploreArticles: () => void;
}

export function AuthorSection({ onExploreArticles }: AuthorSectionProps) {
  const [imgError, setImgError] = useState(false);
  const [isPlayingIntro, setIsPlayingIntro] = useState(false);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleToggleIntroVoice = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (isPlayingIntro) {
      window.speechSynthesis.cancel();
      setIsPlayingIntro(false);
      return;
    }

    window.speechSynthesis.cancel();
    const text =
      "Bienvenue sur Lissasfa Mémoires. Je suis Aziz Mustaphi, animateur radio et rédacteur web. À travers ce portail, je vous invite à redécouvrir l'histoire, l'architecture et les voix chaleureuses de notre quartier à Casablanca.";
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR';
    utterance.rate = 0.98;
    const voices = window.speechSynthesis.getVoices();
    const frVoice = voices.find((v) => v.lang.toLowerCase().startsWith('fr'));
    if (frVoice) utterance.voice = frVoice;

    utterance.onend = () => setIsPlayingIntro(false);
    utterance.onerror = () => setIsPlayingIntro(false);

    setIsPlayingIntro(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <section id="auteur" className="border-b border-slate-200 bg-[#F8FAFC] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Portrait Column */}
          <figure className="lg:col-span-5">
            <div className="aspect-[3/4] w-full max-w-md mx-auto overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              {!imgError ? (
                <img
                  src={MEDIA.azizMustaphiPortrait}
                  alt="Aziz MUSTAPHI, animateur radio et rédacteur web, dans son studio à Casablanca"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-slate-200 p-8 text-center">
                  <Mic className="h-10 w-10 text-[#1E3A8A]" aria-hidden="true" />
                  <p className="mt-3 font-serif text-xl font-semibold text-slate-900">
                    Aziz MUSTAPHI
                  </p>
                </div>
              )}
            </div>
            <figcaption className="mt-2.5 text-center font-serif text-xs italic text-slate-500">
              Fig. 5 — Aziz MUSTAPHI au micro de studio, Casablanca.
            </figcaption>
          </figure>

          {/* Editorial Bio Column */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#1E3A8A]">
              <span>Créateur &amp; Rédacteur en chef</span>
              <span aria-hidden="true">·</span>
              <span>Casablanca</span>
            </div>

            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Aziz MUSTAPHI
            </h2>
            <p className="mt-1 font-serif text-lg italic text-slate-600">
              Animateur radio &amp; Rédacteur web
            </p>

            <div className="my-6 border-t border-slate-200" />

            <div className="space-y-4 text-base leading-relaxed text-slate-700">
              <p className="drop-cap">
                Passionné par la radio de proximité et l’écriture numérique, Aziz MUSTAPHI conçoit
                Lissasfa Mémoires comme une passerelle entre le journalisme sonore et la mise en
                valeur du patrimoine urbain casablancais.
              </p>
              <p>
                Au fil de ses émissions et de ses reportages de terrain, il recueille la mémoire des
                anciens, documente les lieux emblématiques de la Route d’El Jadida jusqu’à Oulad
                Haddou, et met son expertise en rédaction web optimisée (SEO) au service du
                rayonnement culturel du quartier.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-y border-slate-200 py-5 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Ligne éditoriale
                </p>
                <p className="mt-1 text-sm text-slate-800">
                  Histoire locale, patrimoine architectural, voix citoyennes et culture marocaine.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Approche numérique
                </p>
                <p className="mt-1 text-sm text-slate-800">
                  Rédaction web structurée, accessibilité universelle et référencement organique.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleToggleIntroVoice}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1E3A8A] px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#172554] cursor-pointer"
              >
                {isPlayingIntro ? (
                  <>
                    <Square className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Arrêter l'édito vocal</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                    <span>Écouter l'édito d'Aziz MUSTAPHI</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onExploreArticles}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-colors hover:border-[#1E3A8A] hover:text-[#1E3A8A] cursor-pointer"
              >
                <span>Parcourir ses chroniques</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
