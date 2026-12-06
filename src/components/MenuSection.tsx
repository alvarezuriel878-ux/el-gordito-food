import { useMemo, useState } from 'react';
import { Check, Minus, Plus, Search, UtensilsCrossed } from 'lucide-react';
import {
  formatCurrency,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
} from '../data/menuData';

interface MenuSectionProps {
  cartQuantities: Record<string, number>;
  onAddItem: (item: MenuItem) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
}

function BeverageSvg({ type }: { type?: MenuItem['illustrationType'] }) {
  if (type === 'cacao') {
    return (
      <svg viewBox="0 0 64 64" className="h-12 w-12 text-[#27251F]" fill="none" aria-hidden="true">
        <path
          d="M18 20h28l-3.5 30a4 4 0 0 1-4 3.5h-13a4 4 0 0 1-4-3.5L18 20Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M15 20h34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M36 20l4-10" stroke="#264F36" strokeWidth="2" strokeLinecap="round" />
        <circle cx="29" cy="34" r="3" fill="#B69A81" />
        <circle cx="36" cy="40" r="2.5" fill="#B69A81" />
      </svg>
    );
  }
  if (type === 'jamaica') {
    return (
      <svg viewBox="0 0 64 64" className="h-12 w-12 text-[#27251F]" fill="none" aria-hidden="true">
        <path
          d="M20 18h24l-2.5 32a4 4 0 0 1-4 3.5h-11a4 4 0 0 1-4-3.5L20 18Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M23 30c4-2 14-2 18 0" stroke="#B69A81" strokeWidth="2" strokeLinecap="round" />
        <path d="M32 18V9m0 0c3 0 5-2 6-4m-6 4c-3 0-5-2-6-4" stroke="#264F36" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'salsa') {
    return (
      <svg viewBox="0 0 64 64" className="h-12 w-12 text-[#27251F]" fill="none" aria-hidden="true">
        <path
          d="M14 28h36c0 12-7 20-18 20S14 40 14 28Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M20 28c2-5 6-8 12-8s10 3 12 8" stroke="#264F36" strokeWidth="2" strokeLinecap="round" />
        <path d="M24 48h16" stroke="#B69A81" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="h-12 w-12 text-[#27251F]" fill="none" aria-hidden="true">
      <path
        d="M19 20h26l-3 30a4 4 0 0 1-4 3.5H26a4 4 0 0 1-4-3.5L19 20Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="43" cy="20" r="6" stroke="#264F36" strokeWidth="2" />
      <path d="M28 20l-4-9" stroke="#B69A81" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function DishPhoto({ item }: { item: MenuItem }) {
  const [failed, setFailed] = useState(false);

  if (!item.image || failed) {
    return (
      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFECE6] to-[#B69A81]/25 p-6 text-center">
        <UtensilsCrossed className="mb-2 h-8 w-8 text-[#264F36]" aria-hidden="true" />
        <span className="font-display text-sm font-semibold text-[#27251F]">{item.name}</span>
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFECE6]">
      <img
        src={item.image}
        alt={item.name}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}

export function MenuSection({
  cartQuantities,
  onAddItem,
  onUpdateQuantity,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryCounts = useMemo(() => {
    const counts: Record<MenuCategory, number> = {
      all: MENU_ITEMS.length,
      burgers: 0,
      parrilla: 0,
      papas: 0,
      bebidas: 0,
    };
    MENU_ITEMS.forEach((item) => {
      counts[item.category] += 1;
    });
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const photoDishes = filteredItems.filter((item) => Boolean(item.image));
  const craftBoardItems = filteredItems.filter((item) => !item.image);

  return (
    <section id="menu" className="bg-[#F7F7F7] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Search */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-[#264F36]">
              Elige tu categoría favorita
            </p>
            <h2
              className="mt-1 font-display text-2xl font-bold tracking-tight text-[#27251F] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Nuestro Menú
            </h2>
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2D2D2D]/60"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar hamburguesa, tacos..."
              aria-label="Buscar platillos en el menú"
              className="min-h-[42px] w-full rounded-lg border border-[#27251F]/15 bg-white py-2 pl-9 pr-3 text-sm text-[#27251F] placeholder:text-[#2D2D2D]/50 focus:border-[#264F36] focus:outline-none"
            />
          </div>
        </div>

        {/* Visual & Interactive Category Cards */}
        <div
          role="tablist"
          aria-label="Categorías del menú"
          className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            const count = categoryCounts[category.id];
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`group relative flex items-center gap-3 rounded-xl border p-3 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#264F36] ${
                  isActive
                    ? 'border-[#264F36] bg-[#264F36] text-white shadow-sm'
                    : 'border-[#27251F]/12 bg-white text-[#27251F] hover:-translate-y-0.5 hover:border-[#B69A81]'
                }`}
              >
                {/* Visual Circular Thumbnail or Illustration */}
                <div
                  className={`h-12 w-12 shrink-0 overflow-hidden rounded-full border ${
                    isActive
                      ? 'border-[#B69A81] bg-[#27251F]'
                      : 'border-[#B69A81]/60 bg-[#B69A81]/15'
                  }`}
                >
                  {category.thumbImage ? (
                    <img
                      src={category.thumbImage}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <svg
                        viewBox="0 0 32 32"
                        className={`h-6 w-6 ${isActive ? 'text-[#B69A81]' : 'text-[#264F36]'}`}
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M10 10h12l-1.5 15a2 2 0 0 1-2 1.8h-5a2 2 0 0 1-2-1.8L10 10Z"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                        <circle cx="21" cy="10" r="3" stroke="currentColor" strokeWidth="1.8" />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Category Label & Count */}
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-sm font-bold leading-tight">
                    {category.label}
                  </p>
                  <p
                    className={`mt-0.5 truncate text-xs ${
                      isActive ? 'text-[#F7F7F7]/85' : 'text-[#2D2D2D]/70'
                    }`}
                  >
                    {category.subtitle} · <span className="tabular-nums">{count}</span>
                  </p>
                </div>

                {isActive && (
                  <Check className="h-4 w-4 shrink-0 text-[#B69A81]" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {/* Empty state */}
        {filteredItems.length === 0 && (
          <div className="mt-10 rounded-xl border border-[#27251F]/10 bg-white p-10 text-center">
            <p className="font-display text-lg font-semibold text-[#27251F]">
              No encontramos platillos con esa búsqueda
            </p>
            <p className="mt-1 text-sm text-[#2D2D2D]/80">
              Prueba limpiando el filtro para ver toda la carta de El Gordito Food.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex min-h-[40px] items-center rounded-lg bg-[#27251F] px-4 py-2 text-sm font-medium text-white hover:bg-[#2D2D2D] cursor-pointer"
            >
              Ver todo el menú
            </button>
          </div>
        )}

        {/* Featured Photo Dishes Grid */}
        {photoDishes.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {photoDishes.map((item) => {
              const qty = cartQuantities[item.id] ?? 0;
              return (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#27251F]/10 bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <DishPhoto item={item} />

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-xs font-medium text-[#264F36]">
                        {item.categoryLabel}
                      </p>

                      <h3 className="mt-1.5 font-display text-lg font-semibold text-[#27251F]">
                        {item.name}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#2D2D2D]/85">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#27251F]/8 pt-4">
                      <span className="font-mono text-base font-semibold text-[#27251F] tabular-nums">
                        {formatCurrency(item.price)}
                      </span>

                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => onAddItem(item)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#264F36] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1e3f2b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#264F36] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                          <span>Agregar</span>
                        </button>
                      ) : (
                        <div className="inline-flex items-center rounded-lg border border-[#264F36] bg-[#264F36]/8 p-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            aria-label={`Quitar una unidad de ${item.name}`}
                            className="flex h-9 w-9 items-center justify-center rounded-md text-[#27251F] transition-colors hover:bg-white cursor-pointer"
                          >
                            <Minus className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <span className="min-w-[2rem] text-center font-mono text-sm font-semibold text-[#264F36] tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            aria-label={`Agregar otra unidad de ${item.name}`}
                            className="flex h-9 w-9 items-center justify-center rounded-md text-[#27251F] transition-colors hover:bg-white cursor-pointer"
                          >
                            <Plus className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Beverages & Extras Editorial Board */}
        {craftBoardItems.length > 0 && (
          <div id="bebidas" className="mt-12">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-2xl font-bold text-[#27251F]">
                Bebidas Naturales &amp; Complementos
              </h3>
              <p className="text-xs text-[#2D2D2D]/75">
                Preparados frescos cada día
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {craftBoardItems.map((item) => {
                const qty = cartQuantities[item.id] ?? 0;
                return (
                  <article
                    key={item.id}
                    className="flex items-start justify-between gap-4 rounded-xl border border-[#B69A81]/45 bg-[#B69A81]/12 p-5 transition-colors duration-150 hover:bg-[#B69A81]/18"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-[#B69A81]/40 bg-[#F7F7F7]">
                        <BeverageSvg type={item.illustrationType} />
                      </div>

                      <div>
                        <p className="text-xs font-medium text-[#264F36]">
                          {item.categoryLabel}
                        </p>
                        <h4 className="mt-1 font-display text-base font-semibold text-[#27251F]">
                          {item.name}
                        </h4>
                        <p className="mt-1 text-sm leading-snug text-[#2D2D2D]/85">
                          {item.description}
                        </p>
                        <p className="mt-2 font-mono text-sm font-semibold text-[#27251F] tabular-nums">
                          {formatCurrency(item.price)}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 self-end sm:self-center">
                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => onAddItem(item)}
                          className="inline-flex min-h-[40px] items-center gap-1 rounded-lg bg-[#27251F] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#264F36] whitespace-nowrap cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Agregar</span>
                        </button>
                      ) : (
                        <div className="inline-flex items-center rounded-lg border border-[#264F36] bg-white p-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            aria-label={`Quitar una unidad de ${item.name}`}
                            className="flex h-8 w-8 items-center justify-center rounded text-[#27251F] hover:bg-[#F7F7F7] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="min-w-[1.5rem] text-center font-mono text-xs font-semibold text-[#264F36] tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            aria-label={`Agregar otra unidad de ${item.name}`}
                            className="flex h-8 w-8 items-center justify-center rounded text-[#27251F] hover:bg-[#F7F7F7] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
