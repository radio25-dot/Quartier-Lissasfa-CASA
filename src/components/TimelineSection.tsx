import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MapPin } from 'lucide-react';
import { TIMELINE_CHAPTERS } from '../data/heritageData';

export function TimelineSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TIMELINE_CHAPTERS[activeIndex];

  return (
    <section id="histoire" className="border-b border-slate-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-widest uppercase text-[#1E3A8A]">
            Chronologie historique
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Un siècle de métamorphoses entre plaine agricole et ville contemporaine
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Parcourez les cinq grandes époques qui ont dessiné le visage urbain, social et culturel de Lissasfa.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Chapter Selector Rail */}
          <div className="lg:col-span-5">
            <div className="divide-y divide-slate-200 border-y border-slate-200" role="tablist" aria-label="Chapitres historiques de Lissasfa">
              {TIMELINE_CHAPTERS.map((chapter, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={chapter.index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex w-full items-start gap-4 py-4 px-3 text-left transition-colors duration-150 cursor-pointer ${
                      isActive ? 'bg-[#F8FAFC]' : 'bg-white hover:bg-slate-50/70'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-medium tabular-nums pt-1 ${
                        isActive ? 'text-[#1E3A8A]' : 'text-slate-400 group-hover:text-slate-600'
                      }`}
                    >
                      {chapter.index}
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="block font-mono text-xs text-slate-500 tabular-nums">
                        {chapter.period}
                      </span>
                      <span
                        className={`mt-1 block font-serif text-base font-semibold leading-snug ${
                          isActive ? 'text-slate-900' : 'text-slate-700 group-hover:text-slate-900'
                        }`}
                      >
                        {chapter.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Historical Narrative Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={current.index}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-10"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-medium text-[#1E3A8A] tabular-nums">
                      Chapitre {current.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{current.period}</span>
                    <span aria-hidden="true">·</span>
                    <span>{current.locationRef}</span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug text-slate-900 sm:text-3xl">
                    {current.title}
                  </h3>
                  <p className="mt-2 font-serif text-base italic text-slate-600">
                    {current.subtitle}
                  </p>

                  <div className="my-6 border-t border-slate-200" />

                  <p className="drop-cap text-base leading-relaxed text-slate-700">
                    {current.narrative}
                  </p>
                </div>

                <div className="mt-8 border-t border-slate-200 pt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="block text-xs font-medium uppercase tracking-wider text-slate-500">
                      Repère marquant
                    </span>
                    <p className="mt-1 text-sm font-medium text-slate-800">{current.keyFact}</p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A8A] shrink-0">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{current.locationRef}</span>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
