import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';
import type { BlogArticle, BlogCategory } from '../types/heritage';

interface BlogComposerModalProps {
  onPublish: (article: BlogArticle) => void;
  onClose: () => void;
}

const CATEGORIES: Exclude<BlogCategory, 'Tous'>[] = [
  'Histoire',
  'Patrimoine',
  'Culture & Société',
  'Chronique Radio',
];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function BlogComposerModal({ onPublish, onClose }: BlogComposerModalProps) {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState<Exclude<BlogCategory, 'Tous'>>('Culture & Société');
  const [author, setAuthor] = useState('Aziz MUSTAPHI');
  const [pullQuote, setPullQuote] = useState('');
  const [content, setContent] = useState('');
  const [keywordsInput, setKeywordsInput] = useState('Lissasfa, Casablanca, Culture');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 6 || content.trim().length < 40) {
      setError('Veuillez saisir un titre clair (min. 6 caractères) et un récit complet (min. 40 caractères).');
      return;
    }

    const paragraphs = content
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean);

    const now = new Date();
    const formattedDate = now.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    const wordCount = content.trim().split(/\s+/).length;
    const minutes = Math.max(2, Math.ceil(wordCount / 180));

    const newArticle: BlogArticle = {
      id: `art-custom-${Date.now()}`,
      slug: `${slugify(title)}-${Date.now().toString().slice(-4)}`,
      accessionCode: `CHR-${String(Math.floor(10 + Math.random() * 89))}`,
      category,
      title: title.trim(),
      subtitle:
        subtitle.trim() ||
        'Nouvelle chronique culturelle consacrée à la vie et au patrimoine de Lissasfa.',
      excerpt: paragraphs[0].slice(0, 155) + (paragraphs[0].length > 155 ? '…' : ''),
      publishedAt: formattedDate,
      publishedIso: now.toISOString().split('T')[0],
      readTime: `${minutes} min de lecture`,
      radioDuration: `0${Math.min(9, minutes)}:15`,
      author: author.trim() || 'Aziz MUSTAPHI',
      authorRole: 'Animateur radio & Rédacteur web',
      pullQuote:
        pullQuote.trim() ||
        'Chaque rue de Lissasfa porte une histoire qui mérite d’être écoutée et transmise.',
      sections: [
        {
          heading: 'Récit & observations',
          paragraphs,
          marginNote: 'Chronique publiée directement depuis l’atelier éditorial local.',
        },
      ],
      seoKeywords: keywordsInput
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean),
      isUserCreated: true,
    };

    onPublish(newArticle);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="composer-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="composer-title" className="font-serif text-xl font-semibold text-slate-900">
              Publier une nouvelle chronique
            </h2>
            <p className="text-xs text-slate-500">
              Enregistrement local immédiat dans la revue éditoriale
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer l'atelier de rédaction"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="max-h-[78vh] overflow-y-auto p-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="post-category" className="block text-xs font-medium text-slate-700">
                Rubrique
              </label>
              <select
                id="post-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as Exclude<BlogCategory, 'Tous'>)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="post-author" className="block text-xs font-medium text-slate-700">
                Auteur
              </label>
              <input
                id="post-author"
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </div>
          </div>

          <div>
            <label htmlFor="post-title" className="block text-xs font-medium text-slate-700">
              Titre de l'article
            </label>
            <input
              id="post-title"
              type="text"
              required
              placeholder="Ex. : Les cafés littéraires et la vie nocturne à Lissasfa"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />
          </div>

          <div>
            <label htmlFor="post-subtitle" className="block text-xs font-medium text-slate-700">
              Chapô éditorial
            </label>
            <input
              id="post-subtitle"
              type="text"
              placeholder="Court résumé d'accroche optimisé pour le référencement..."
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />
          </div>

          <div>
            <label htmlFor="post-quote" className="block text-xs font-medium text-slate-700">
              Citation mise en avant (optionnel)
            </label>
            <input
              id="post-quote"
              type="text"
              placeholder="Une phrase forte extraite de la chronique..."
              value={pullQuote}
              onChange={(e) => setPullQuote(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />
          </div>

          <div>
            <label htmlFor="post-content" className="block text-xs font-medium text-slate-700">
              Corps de l'article (séparez les paragraphes par un saut de ligne)
            </label>
            <textarea
              id="post-content"
              rows={5}
              required
              placeholder="Rédigez votre chronique culturelle ou récit historique..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />
          </div>

          <div>
            <label htmlFor="post-keywords" className="block text-xs font-medium text-slate-700">
              Mots-clés SEO (séparés par des virgules)
            </label>
            <input
              id="post-keywords"
              type="text"
              value={keywordsInput}
              onChange={(e) => setKeywordsInput(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />
          </div>

          {error && <p className="text-xs font-medium text-red-700">{error}</p>}

          <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="min-h-[40px] rounded-lg bg-[#1E3A8A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#172554] cursor-pointer"
            >
              Publier l'article
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
