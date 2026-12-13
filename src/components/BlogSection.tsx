import { useMemo, useState } from 'react';
import { ArrowUpRight, Bookmark, PenLine, Search } from 'lucide-react';
import type { BlogArticle, BlogCategory } from '../types/heritage';

interface BlogSectionProps {
  articles: BlogArticle[];
  savedIds: string[];
  onSelectArticle: (article: BlogArticle) => void;
  onToggleSave: (id: string) => void;
  onOpenComposer: () => void;
}

const BLOG_CATEGORIES: BlogCategory[] = [
  'Tous',
  'Histoire',
  'Patrimoine',
  'Culture & Société',
  'Chronique Radio',
];

export function BlogSection({
  articles,
  savedIds,
  onSelectArticle,
  onToggleSave,
  onOpenComposer,
}: BlogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('Tous');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlySaved, setOnlySaved] = useState(false);

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return articles.filter((article) => {
      if (selectedCategory !== 'Tous' && article.category !== selectedCategory) return false;
      if (onlySaved && !savedIds.includes(article.id)) return false;
      if (!query) return true;
      const haystack = `${article.title} ${article.subtitle} ${article.excerpt} ${article.seoKeywords.join(' ')}`.toLowerCase();
      return haystack.includes(query);
    });
  }, [articles, selectedCategory, searchQuery, onlySaved, savedIds]);

  const leadArticle = filteredArticles[0];
  const secondaryArticles = filteredArticles.slice(1, 3);
  const archiveArticles = filteredArticles.slice(3);

  return (
    <section id="blog" className="border-b border-slate-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-[#1E3A8A]">
              Revue &amp; Chroniques
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Le blog culturel de Lissasfa
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Récits de terrain, portraits d’artisans et chroniques radiophoniques rédigés par Aziz MUSTAPHI pour
              valoriser la mémoire du quartier.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenComposer}
            className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-colors hover:border-[#1E3A8A] hover:text-[#1E3A8A] lg:self-auto cursor-pointer"
          >
            <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Rédiger une chronique</span>
          </button>
        </div>

        {/* Filter Bar & Search */}
        <div className="mt-8 flex flex-col gap-4 border-y border-slate-200 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filtrer les articles par rubrique"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F1F5F9] p-1"
          >
            {BLOG_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-64 sm:flex-initial">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un sujet..."
                aria-label="Rechercher un article dans le blog"
                className="h-10 w-full rounded-lg border border-slate-200 bg-white pr-3 pl-9 text-sm text-slate-800 placeholder:text-slate-400"
              />
            </div>

            <button
              type="button"
              onClick={() => setOnlySaved((prev) => !prev)}
              aria-pressed={onlySaved}
              className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                onlySaved
                  ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Favoris ({savedIds.length})</span>
            </button>
          </div>
        </div>

        {/* Empty State */}
        {filteredArticles.length === 0 ? (
          <div className="mt-10 rounded-xl border border-slate-200 bg-[#F8FAFC] px-6 py-12 text-center">
            <p className="font-serif text-xl font-medium text-slate-900">
              Aucune chronique ne correspond à votre recherche
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Essayez un autre mot-clé ou réinitialisez les filtres de rubrique.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Tous');
                setSearchQuery('');
                setOnlySaved(false);
              }}
              className="mt-5 inline-flex min-h-[40px] items-center rounded-lg bg-[#1E3A8A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#172554] cursor-pointer"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-12">
            {/* Tier 1: Lead Story */}
            {leadArticle && (
              <article className="grid grid-cols-1 gap-8 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-8 lg:grid-cols-12 lg:items-stretch">
                <div className="lg:col-span-6">
                  <button
                    type="button"
                    onClick={() => onSelectArticle(leadArticle)}
                    className="block h-full w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100 text-left cursor-pointer"
                  >
                    {leadArticle.coverImage ? (
                      <img
                        src={leadArticle.coverImage}
                        alt={leadArticle.title}
                        referrerPolicy="no-referrer"
                        className="aspect-[4/3] h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex aspect-[4/3] h-full w-full flex-col justify-between bg-slate-900 p-6 text-white">
                        <span className="font-mono text-xs text-slate-300">
                          {leadArticle.accessionCode}
                        </span>
                        <p className="font-serif text-2xl italic">« {leadArticle.pullQuote} »</p>
                      </div>
                    )}
                  </button>
                </div>

                <div className="flex flex-col justify-between lg:col-span-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-[#1E3A8A]">À la une</span>
                      <span aria-hidden="true">·</span>
                      <span>{leadArticle.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{leadArticle.publishedAt}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{leadArticle.readTime}</span>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug text-slate-900 sm:text-3xl">
                      <button
                        type="button"
                        onClick={() => onSelectArticle(leadArticle)}
                        className="text-left hover:text-[#1E3A8A] transition-colors cursor-pointer"
                      >
                        {leadArticle.title}
                      </button>
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-slate-600">
                      {leadArticle.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-200 pt-4">
                    <div className="text-xs text-slate-600">
                      Par <span className="font-semibold text-slate-900">{leadArticle.author}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onToggleSave(leadArticle.id)}
                        aria-label={
                          savedIds.includes(leadArticle.id)
                            ? 'Retirer des favoris'
                            : 'Enregistrer dans les favoris'
                        }
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                          savedIds.includes(leadArticle.id)
                            ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectArticle(leadArticle)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#1E3A8A] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#172554] cursor-pointer"
                      >
                        <span>Lire le dossier</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            )}

            {/* Tier 2: Secondary Features */}
            {secondaryArticles.length > 0 && (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {secondaryArticles.map((article) => {
                  const isSaved = savedIds.includes(article.id);
                  return (
                    <article
                      key={article.id}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300"
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() => onSelectArticle(article)}
                          className="block w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100 text-left cursor-pointer"
                        >
                          {article.coverImage ? (
                            <img
                              src={article.coverImage}
                              alt={article.title}
                              referrerPolicy="no-referrer"
                              className="aspect-[4/3] w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                            />
                          ) : (
                            <div className="flex aspect-[4/3] w-full flex-col justify-between bg-[#F8FAFC] p-6">
                              <span className="font-mono text-xs text-[#1E3A8A]">
                                {article.accessionCode}
                              </span>
                              <p className="font-serif text-lg italic text-slate-800">
                                « {article.pullQuote} »
                              </p>
                            </div>
                          )}
                        </button>

                        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span>{article.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{article.publishedAt}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{article.readTime}</span>
                        </div>

                        <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-slate-900">
                          <button
                            type="button"
                            onClick={() => onSelectArticle(article)}
                            className="text-left hover:text-[#1E3A8A] transition-colors cursor-pointer"
                          >
                            {article.title}
                          </button>
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
                        <span className="text-xs text-slate-500">Par {article.author}</span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onToggleSave(article.id)}
                            aria-label={isSaved ? 'Retirer des favoris' : 'Enregistrer'}
                            className={`inline-flex h-8 w-8 items-center justify-center rounded-md border transition-colors cursor-pointer ${
                              isSaved
                                ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onSelectArticle(article)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] hover:underline cursor-pointer"
                          >
                            <span>Lire</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Tier 3: Department / Archive List Rows */}
            {archiveArticles.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                  Archives &amp; Chroniques complémentaires
                </h3>
                <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
                  {archiveArticles.map((article) => {
                    const isSaved = savedIds.includes(article.id);
                    return (
                      <div
                        key={article.id}
                        className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            <span className="font-mono text-[#1E3A8A] tabular-nums">
                              {article.accessionCode}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{article.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{article.publishedAt}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">{article.readTime}</span>
                          </div>
                          <h4 className="mt-1 font-serif text-lg font-semibold text-slate-900">
                            <button
                              type="button"
                              onClick={() => onSelectArticle(article)}
                              className="text-left hover:text-[#1E3A8A] transition-colors cursor-pointer"
                            >
                              {article.title}
                            </button>
                          </h4>
                          <p className="mt-1 text-sm text-slate-600 line-clamp-2">
                            {article.excerpt}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => onToggleSave(article.id)}
                            aria-label={isSaved ? 'Retirer des favoris' : 'Enregistrer'}
                            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                              isSaved
                                ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onSelectArticle(article)}
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 hover:border-[#1E3A8A] hover:text-[#1E3A8A] cursor-pointer"
                          >
                            <span>Ouvrir</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
