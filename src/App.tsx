import { useMemo, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { CartDrawer, CartEntry } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { ServiceShowcase } from './components/ServiceShowcase';
import { formatCurrency, MENU_ITEMS, MenuItem } from './data/menuData';

export default function App() {
  const [cartQuantities, setCartQuantities] = useState<Record<string, number>>({});
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddItem = (item: MenuItem) => {
    setCartQuantities((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] ?? 0) + 1,
    }));
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartQuantities((prev) => {
      const nextQty = (prev[id] ?? 0) + delta;
      if (nextQty <= 0) {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      }
      return {
        ...prev,
        [id]: nextQty,
      };
    });
  };

  const handleRemoveItem = (id: string) => {
    setCartQuantities((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
  };

  const handleClearCart = () => {
    setCartQuantities({});
  };

  const cartEntries: CartEntry[] = useMemo(() => {
    return MENU_ITEMS.filter((item) => (cartQuantities[item.id] ?? 0) > 0).map((item) => ({
      item,
      quantity: cartQuantities[item.id],
    }));
  }, [cartQuantities]);

  const cartCount = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartEntries]
  );

  const cartSubtotal = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0),
    [cartEntries]
  );

  return (
    <div className="min-h-screen bg-[#F7F7F7] text-[#27251F]">
      <Header
        cartCount={cartCount}
        cartSubtotal={cartSubtotal}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>
        <Hero />
        <MenuSection
          cartQuantities={cartQuantities}
          onAddItem={handleAddItem}
          onUpdateQuantity={handleUpdateQuantity}
        />
        <ServiceShowcase />
      </main>

      <Footer />

      {/* Compact Mobile Bottom Cart Bar (<= 52px height to stay within 15% sticky budget) */}
      {cartCount > 0 && !isCartOpen && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#27251F]/12 bg-[#27251F] px-4 py-2.5 text-white md:hidden">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="flex w-full items-center justify-between text-sm font-semibold cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 text-[#B69A81]" aria-hidden="true" />
              <span>Ver mi pedido ({cartCount})</span>
            </span>
            <span className="font-mono text-sm text-[#B69A81] tabular-nums">
              {formatCurrency(cartSubtotal)} →
            </span>
          </button>
        </div>
      )}

      <CartDrawer
        isOpen={isCartOpen}
        entries={cartEntries}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
