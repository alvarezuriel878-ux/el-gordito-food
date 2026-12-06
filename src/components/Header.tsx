import { ShoppingBag } from 'lucide-react';
import { BUSINESS_CONFIG, formatCurrency } from '../data/menuData';

interface HeaderProps {
  cartCount: number;
  cartSubtotal: number;
  onOpenCart: () => void;
}

export function Header({ cartCount, cartSubtotal, onOpenCart }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#27251F]/10 bg-[#F7F7F7]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#inicio"
          className="font-display text-lg font-bold tracking-tight text-[#27251F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#264F36] sm:text-xl"
        >
          {BUSINESS_CONFIG.name}
        </a>

        {/* Zone 2: Concise single-line text navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#2D2D2D]"
        >
          <a
            href="#menu"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#264F36] hover:underline underline-offset-4"
          >
            Menú
          </a>
          <a
            href="#bebidas"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#264F36] hover:underline underline-offset-4"
          >
            Bebidas
          </a>
          <a
            href="#servicio-digital"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#264F36] hover:underline underline-offset-4"
          >
            Cotizar Menú
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[40px] items-center gap-2.5 rounded-lg bg-[#264F36] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1e3f2b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#264F36] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Mi Pedido</span>
            <span className="tabular-nums font-mono text-xs text-[#F7F7F7]/90">
              ({cartCount}){cartCount > 0 ? ` · ${formatCurrency(cartSubtotal)}` : ''}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
