import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Compass,
  ExternalLink,
  Landmark,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { HERITAGE_PLACES } from '../data/heritageData';
import type { HeritagePlace, MapCategory } from '../types/heritage';

const MAP_CATEGORIES: MapCategory[] = [
  'Tous',
  'Patrimoine',
  'Vie Locale',
  'Urbanisme',
  'Culture',
];

export function InteractiveMap() {
  const [selectedCategory, setSelectedCategory] = useState<MapCategory>('Tous');
  const [selectedPlaceId, setSelectedPlaceId] = useState<string>(HERITAGE_PLACES[0].id);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const dragOrigin = useRef<{ x: number; y: number } | null>(null);

  const filteredPlaces = useMemo(() => {
    if (selectedCategory === 'Tous') return HERITAGE_PLACES;
    return HERITAGE_PLACES.filter((place) => place.category === selectedCategory);
  }, [selectedCategory]);

  const activePlace: HeritagePlace = useMemo(() => {
    const match = filteredPlaces.find((p) => p.id === selectedPlaceId);
    return match ?? filteredPlaces[0] ?? HERITAGE_PLACES[0];
  }, [filteredPlaces, selectedPlaceId]);

  const handleCategoryChange = (cat: MapCategory) => {
    setSelectedCategory(cat);
    const nextList =
      cat === 'Tous' ? HERITAGE_PLACES : HERITAGE_PLACES.filter((p) => p.category === cat);
    if (nextList.length > 0 && !nextList.some((p) => p.id === selectedPlaceId)) {
      setSelectedPlaceId(nextList[0].id);
    }
  };

  const handleZoomIn = () => setZoom((z) => Math.min(2.2, Number((z + 0.25).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))));
  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setIsDragging(true);
    dragOrigin.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragOrigin.current) return;
    const limit = 110 * zoom;
    const nextX = Math.max(-limit, Math.min(limit, e.clientX - dragOrigin.current.x));
    const nextY = Math.max(-limit, Math.min(limit, e.clientY - dragOrigin.current.y));
    setPan({ x: nextX, y: nextY });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragOrigin.current = null;
  };

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${activePlace.coordinates.lat},${activePlace.coordinates.lng}`;

  return (
    <section id="carte" className="border-b border-slate-200 bg-[#F8FAFC] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header & Category Filter Tabs */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-[#1E3A8A]">
              Cartographie patrimoniale
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Carte interactive des lieux clés de Lissasfa
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Explorez les axes historiques, mosquées, marchés artisanaux et espaces culturels du quartier.
              Sélectionnez un repère pour consulter son dossier d’archives.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrer les lieux par catégorie"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 self-start lg:self-auto"
          >
            {MAP_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(category)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'bg-[#1E3A8A] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Map + Dossier Split */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Interactive Vector Cartography Canvas */}
          <div className="lg:col-span-7 flex flex-col">
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className={`relative h-[440px] sm:h-[520px] lg:h-full lg:min-h-[540px] w-full overflow-hidden rounded-xl border border-slate-200 bg-[#F1F5F9] select-none ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
              aria-label="Plan interactif du patrimoine de Lissasfa, Casablanca"
            >
              {/* Map Toolbar (Zoom & Reset) */}
              <div className="absolute top-3 right-3 z-20 flex flex-col gap-1.5 rounded-lg border border-slate-200 bg-white/95 p-1 shadow-xs backdrop-blur-xs">
                <button
                  type="button"
                  onClick={handleZoomIn}
                  aria-label="Zoomer sur la carte"
                  className="flex h-9 w-9 items-center justify-center rounded-md text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleZoomOut}
                  aria-label="Dézoomer sur la carte"
                  className="flex h-9 w-9 items-center justify-center rounded-md text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleResetView}
                  aria-label="Réinitialiser la vue de la carte"
                  className="flex h-9 w-9 items-center justify-center rounded-md text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>

              {/* Compass & Scale Legend */}
              <div className="pointer-events-none absolute top-3 left-3 z-20 flex items-center gap-2 rounded-lg border border-slate-200 bg-white/95 px-3 py-1.5 text-xs font-medium text-slate-700">
                <Compass className="h-3.5 w-3.5 text-[#1E3A8A]" aria-hidden="true" />
                <span>Lissasfa · Casablanca</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                  {Math.round(zoom * 100)}%
                </span>
              </div>

              <div className="pointer-events-none absolute bottom-3 left-3 z-20 flex items-center gap-3 rounded-lg border border-slate-200 bg-white/95 px-3 py-1.5 text-[11px] text-slate-600">
                <span className="font-mono tabular-nums">33.5289° N, 7.6586° W</span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-1.5 w-8 border-x border-b border-slate-700" />
                  <span className="font-mono">500 m</span>
                </span>
              </div>

              {/* Transformable Map Layer */}
              <div
                style={{
                  transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                  transition: isDragging ? 'none' : 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="relative h-full w-full origin-center"
              >
                {/* Architectural Cartography SVG */}
                <svg
                  viewBox="0 0 1000 800"
                  preserveAspectRatio="xMidYMid slice"
                  className="h-full w-full"
                  aria-hidden="true"
                >
                  {/* Subtle Topographic Grid */}
                  <defs>
                    <pattern id="lissasfa-grid" width="50" height="50" patternUnits="userSpaceOnUse">
                      <path
                        d="M 50 0 L 0 0 0 50"
                        fill="none"
                        stroke="#CBD5E1"
                        strokeWidth="0.6"
                        strokeOpacity="0.55"
                      />
                    </pattern>
                  </defs>
                  <rect width="1000" height="800" fill="#F1F5F9" />
                  <rect width="1000" height="800" fill="url(#lissasfa-grid)" />

                  {/* Urban Sector Blocks */}
                  <path
                    d="M 110 180 L 420 140 L 470 360 L 140 410 Z"
                    fill="#E2E8F0"
                    fillOpacity="0.55"
                    stroke="#CBD5E1"
                    strokeWidth="1"
                  />
                  <path
                    d="M 210 430 L 560 390 L 590 610 L 240 650 Z"
                    fill="#E2E8F0"
                    fillOpacity="0.65"
                    stroke="#CBD5E1"
                    strokeWidth="1"
                  />
                  <path
                    d="M 590 210 L 870 160 L 890 470 L 610 490 Z"
                    fill="#E2E8F0"
                    fillOpacity="0.5"
                    stroke="#CBD5E1"
                    strokeWidth="1"
                  />
                  {/* Green Zones / Vergers & Jardins */}
                  <ellipse cx="490" cy="495" rx="58" ry="38" fill="#DCFCE7" stroke="#86EFAC" strokeWidth="1" />
                  <path
                    d="M 420 570 Q 540 560 660 640 L 620 710 Q 500 680 410 660 Z"
                    fill="#DCFCE7"
                    fillOpacity="0.7"
                    stroke="#86EFAC"
                    strokeWidth="1"
                  />

                  {/* Secondary Neighborhood Streets */}
                  <path
                    d="M 140 310 L 820 260 M 190 480 L 790 420 M 320 120 L 390 700 M 510 100 L 540 720"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />

                  {/* Tramway / Mobilité Corridor */}
                  <path
                    d="M 570 60 C 590 170 620 230 660 320 C 710 430 780 540 860 660"
                    fill="none"
                    stroke="#94A3B8"
                    strokeWidth="3"
                    strokeDasharray="8 6"
                  />

                  {/* Primary Artery: Route d'El Jadida (RN1) */}
                  <path
                    d="M 860 70 C 710 180 580 280 440 410 C 310 530 180 650 70 760"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="18"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 860 70 C 710 180 580 280 440 410 C 310 530 180 650 70 760"
                    fill="none"
                    stroke="#1E3A8A"
                    strokeOpacity="0.28"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />

                  {/* Rocade Sud / Liaison Sidi Maârouf */}
                  <path
                    d="M 60 220 C 260 240 470 230 890 190"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />

                  {/* Cartographic Labels */}
                  <text
                    x="685"
                    y="120"
                    fill="#475569"
                    fontSize="13"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Vers Casablanca Centre / Sidi Maârouf
                  </text>
                  <text
                    x="95"
                    y="735"
                    fill="#475569"
                    fontSize="13"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Route d’El Jadida (RN1)
                  </text>
                  <text
                    x="255"
                    y="355"
                    fill="#64748B"
                    fontSize="14"
                    letterSpacing="2"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    LISSASFA I &amp; II
                  </text>
                  <text
                    x="640"
                    y="420"
                    fill="#64748B"
                    fontSize="14"
                    letterSpacing="2"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    HAY AL-FATH
                  </text>
                  <text
                    x="470"
                    y="675"
                    fill="#64748B"
                    fontSize="14"
                    letterSpacing="2"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    OULAD HADDOU
                  </text>
                </svg>

                {/* Interactive Place Pins */}
                {filteredPlaces.map((place) => {
                  const isSelected = place.id === activePlace.id;
                  return (
                    <button
                      key={place.id}
                      type="button"
                      onClick={() => setSelectedPlaceId(place.id)}
                      aria-label={`${place.accessionCode} — ${place.name}`}
                      aria-pressed={isSelected}
                      style={{
                        left: `${place.mapPos.x}%`,
                        top: `${place.mapPos.y}%`,
                        transform: `translate(-50%, -50%) scale(${1 / Math.sqrt(zoom)})`,
                      }}
                      className={`group absolute z-10 flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-left transition-all duration-150 cursor-pointer ${
                        isSelected
                          ? 'z-30 border-[#1E3A8A] bg-[#1E3A8A] text-white shadow-md'
                          : 'border-slate-300 bg-white/95 text-slate-800 shadow-xs hover:border-[#1E3A8A] hover:bg-white'
                      }`}
                    >
                      <MapPin
                        className={`h-3.5 w-3.5 shrink-0 ${
                          isSelected ? 'text-white' : 'text-[#1E3A8A]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[11px] font-medium tabular-nums whitespace-nowrap">
                        {place.accessionCode}
                      </span>
                      <span className="hidden xl:inline max-w-[130px] truncate text-xs font-medium">
                        {place.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Heritage Dossier Panel */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.aside
                key={activePlace.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-7"
              >
                <div>
                  {/* Metadata Line (Zero-Pill Discipline) */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-medium text-[#1E3A8A] tabular-nums">
                      {activePlace.accessionCode}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activePlace.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activePlace.era}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug text-slate-900">
                    {activePlace.name}
                  </h3>

                  <p className="mt-2 font-mono text-xs text-slate-500 tabular-nums">
                    GPS : {activePlace.coordinates.lat.toFixed(4)}° N,{' '}
                    {Math.abs(activePlace.coordinates.lng).toFixed(4)}° W
                  </p>

                  {/* Optional Landmark Image or Archival Emblem */}
                  {activePlace.image && !failedImages[activePlace.id] ? (
                    <figure className="mt-5">
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                        <img
                          src={activePlace.image}
                          alt={activePlace.name}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [activePlace.id]: true }))
                          }
                          className="h-full w-full object-cover"
                        />
                      </div>
                      {activePlace.imageCaption && (
                        <figcaption className="mt-2 font-serif text-xs italic text-slate-500">
                          {activePlace.imageCaption}
                        </figcaption>
                      )}
                    </figure>
                  ) : (
                    <div className="mt-5 flex items-center gap-4 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#1E3A8A]">
                        <Landmark className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                          Notice d’archive
                        </p>
                        <p className="mt-0.5 text-sm text-slate-700">{activePlace.summary}</p>
                      </div>
                    </div>
                  )}

                  <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-700">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Récit historique
                      </h4>
                      <p className="mt-1">{activePlace.historicalStory}</p>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Portée culturelle
                      </h4>
                      <p className="mt-1">{activePlace.culturalSignificance}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-200 pt-4">
                  <p className="text-xs text-slate-600">
                    <span className="font-semibold text-slate-900">Conseil de visite : </span>
                    {activePlace.visitorTip}
                  </p>

                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
                  >
                    <span>Ouvrir la position dans Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </motion.aside>
            </AnimatePresence>
          </div>
        </div>

        {/* Accessible Quick-Select Directory Strip below Map */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {filteredPlaces.map((place) => {
            const isSelected = place.id === activePlace.id;
            return (
              <button
                key={place.id}
                type="button"
                onClick={() => setSelectedPlaceId(place.id)}
                className={`flex flex-col items-start rounded-lg border p-3.5 text-left transition-colors duration-150 cursor-pointer ${
                  isSelected
                    ? 'border-[#1E3A8A] bg-white shadow-xs'
                    : 'border-slate-200 bg-white/70 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-mono font-medium text-[#1E3A8A] tabular-nums">
                    {place.accessionCode}
                  </span>
                  <span>{place.category}</span>
                </div>
                <span className="mt-1.5 font-serif text-sm font-semibold text-slate-900 line-clamp-1">
                  {place.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
