import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { INITIAL_BLOG_ARTICLES } from './data/heritageData';
import type { BlogArticle } from './types/heritage';
import { updatePageSeo } from './utils/seo';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TimelineSection } from './components/TimelineSection';
import { InteractiveMap } from './components/InteractiveMap';
import { BlogSection } from './components/BlogSection';
import { AuthorSection } from './components/AuthorSection';
import { Footer } from './components/Footer';
import { ArticleModal } from './components/ArticleModal';
import { BlogComposerModal } from './components/BlogComposerModal';

const STORAGE_CUSTOM_ARTICLES_KEY = 'lissasfa_custom_articles_v1';
const STORAGE_SAVED_IDS_KEY = 'lissasfa_saved_articles_v1';

function readStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [customArticles, setCustomArticles] = useState<BlogArticle[]>(() =>
    readStoredJson<BlogArticle[]>(STORAGE_CUSTOM_ARTICLES_KEY, [])
  );
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readStoredJson<string[]>(STORAGE_SAVED_IDS_KEY, [])
  );
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);
  const [composerOpen, setComposerOpen] = useState(false);

  const allArticles = useMemo(
    () => [...customArticles, ...INITIAL_BLOG_ARTICLES],
    [customArticles]
  );

  // Sync ?article=<slug> on initial load and browser back/forward navigation
  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const slug = params.get('article');
      if (!slug) {
        setActiveArticle(null);
        updatePageSeo(null);
        return;
      }
      const matched = allArticles.find((a) => a.slug === slug) ?? null;
      setActiveArticle(matched);
      updatePageSeo(matched);
    };

    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, [allArticles]);

  const handleSelectArticle = useCallback((article: BlogArticle) => {
    setActiveArticle(article);
    updatePageSeo(article);
    const url = new URL(window.location.href);
    url.searchParams.set('article', article.slug);
    window.history.pushState({ articleSlug: article.slug }, '', url.toString());
  }, []);

  const handleCloseArticle = useCallback(() => {
    setActiveArticle(null);
    updatePageSeo(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('article');
    window.history.pushState({}, '', url.toString());
  }, []);

  const handleToggleSave = useCallback((id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_SAVED_IDS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota issues safely
      }
      return next;
    });
  }, []);

  const handlePublishArticle = useCallback(
    (newArticle: BlogArticle) => {
      setCustomArticles((prev) => {
        const next = [newArticle, ...prev];
        try {
          window.localStorage.setItem(STORAGE_CUSTOM_ARTICLES_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage quota issues safely
        }
        return next;
      });
      setComposerOpen(false);
      handleSelectArticle(newArticle);
    },
    [handleSelectArticle]
  );

  const handleNavigateSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#1E3A8A] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Aller au contenu principal
      </a>

      <Header onNavigateSection={handleNavigateSection} />

      <main id="contenu-principal">
        <HeroSection
          onExploreMap={() => handleNavigateSection('carte')}
          onReadBlog={() => handleNavigateSection('blog')}
        />

        <TimelineSection />

        <InteractiveMap />

        <BlogSection
          articles={allArticles}
          savedIds={savedIds}
          onSelectArticle={handleSelectArticle}
          onToggleSave={handleToggleSave}
          onOpenComposer={() => setComposerOpen(true)}
        />

        <AuthorSection onExploreArticles={() => handleNavigateSection('blog')} />
      </main>

      <Footer onNavigateSection={handleNavigateSection} />

      <AnimatePresence>
        {activeArticle && (
          <ArticleModal
            article={activeArticle}
            isSaved={savedIds.includes(activeArticle.id)}
            onToggleSave={handleToggleSave}
            onClose={handleCloseArticle}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {composerOpen && (
          <BlogComposerModal
            onPublish={handlePublishArticle}
            onClose={() => setComposerOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
