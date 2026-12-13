import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Landmark } from 'lucide-react';
import { MEDIA } from '../data/media';

interface HeroSectionProps {
  onExploreMap: () => void;
  onReadBlog: () => void;
}

const KEY_METRICS = [
  {
    value: '1920 – 2026',
    label: 'Un siècle de mémoire casablancaise',
  },
  {
    value: '08 Lieux',
    label: 'Repères patrimoniaux cartographiés',
  },
  {
    value: '06 Chroniques',
    label: 'Récits éditoriaux et capsules audio',
  },
  {
    value: 'Aziz MUSTAPHI',
    label: 'Animateur radio & Rédacteur web',
  },
];

export function HeroSection({ onExploreMap, onReadBlog }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="accueil" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 lg:px-8 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wider uppercase text-slate-500">
                <span>Casablanca</span>
                <span aria-hidden="true">·</span>
                <span>Arrondissement Hay Hassani</span>
                <span aria-hidden="true">·</span>
                <span>Archives &amp; Culture</span>
              </div>

              <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem]">
                Lissasfa, mémoire vivante du sud casablancais
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Des terres fertiles de la Chaouia aux boulevards blancs d’aujourd’hui, découvrez l’histoire,
                l’architecture de proximité et les figures humaines qui façonnent l’âme du quartier Lissasfa à
                Casablanca.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={onExploreMap}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#172554] cursor-pointer"
              >
                <span>Découvrir le patrimoine</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onReadBlog}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 cursor-pointer"
              >
                <BookOpen className="h-4 w-4 text-[#1E3A8A]" aria-hidden="true" />
                <span>Lire les chroniques</span>
              </button>
            </div>
          </motion.div>

          {/* Right Media Column (matched height with items-stretch) */}
          <motion.figure
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:col-span-6"
          >
            <div className="relative flex-1 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 min-h-[280px] lg:min-h-[380px]">
              {!imgError ? (
                <img
                  src={MEDIA.heroLissasfa}
                  alt="Perspective architecturale du sud de Casablanca et de la Route d'El Jadida à l'heure dorée"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-center">
                  <Landmark className="h-10 w-10 text-[#1E3A8A]" aria-hidden="true" />
                  <p className="mt-3 font-serif text-lg font-medium text-slate-800">
                    Lissasfa · Porte Sud de Casablanca
                  </p>
                </div>
              )}
            </div>
            <figcaption className="mt-2.5 font-serif text-xs italic text-slate-500">
              Fig. 0 — Lumière atlantique sur l’axe méridional reliant Casablanca à la plaine de la Chaouia.
            </figcaption>
          </motion.figure>
        </div>
      </div>

      {/* Full-Width 4-Column Quantitative Strip below Hero Split */}
      <div className="border-y border-slate-200 bg-[#F8FAFC]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-slate-200 px-4 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4 sm:px-6 lg:px-8">
          {KEY_METRICS.map((metric) => (
            <div key={metric.value} className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0">
              <p className="font-mono text-sm font-medium tracking-tight text-[#1E3A8A] tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 text-sm text-slate-600">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
