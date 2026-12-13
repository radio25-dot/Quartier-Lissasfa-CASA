interface FooterProps {
  onNavigateSection: (id: string) => void;
}

export function Footer({ onNavigateSection }: FooterProps) {
  const scrollTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigateSection(id);
  };

  return (
    <footer className="bg-white py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 border-b border-slate-200 pb-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <p className="font-serif text-lg font-semibold text-slate-900">Lissasfa Mémoires</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Revue numérique dédiée à l’histoire, au patrimoine et à la culture du quartier Lissasfa à
              Casablanca. Conception éditoriale et rédaction web par{' '}
              <span className="font-semibold text-slate-900">Aziz MUSTAPHI</span>.
            </p>
          </div>

          <nav aria-label="Liens de pied de page" className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-600">
            <a href="#accueil" onClick={scrollTo('accueil')} className="hover:text-[#1E3A8A]">
              Accueil
            </a>
            <a href="#histoire" onClick={scrollTo('histoire')} className="hover:text-[#1E3A8A]">
              Chronologie
            </a>
            <a href="#carte" onClick={scrollTo('carte')} className="hover:text-[#1E3A8A]">
              Carte interactive
            </a>
            <a href="#blog" onClick={scrollTo('blog')} className="hover:text-[#1E3A8A]">
              Blog culturel
            </a>
            <a href="#auteur" onClick={scrollTo('auteur')} className="hover:text-[#1E3A8A]">
              Aziz MUSTAPHI
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Lissasfa Mémoires · Casablanca, Maroc.</p>
          <p>Créé par Aziz MUSTAPHI — Animateur radio &amp; Rédacteur web.</p>
        </div>
      </div>
    </footer>
  );
}
