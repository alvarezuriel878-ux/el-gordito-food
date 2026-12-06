import { BUSINESS_CONFIG } from '../data/menuData';

export function Footer() {
  return (
    <footer className="border-t border-[#27251F]/10 bg-[#27251F] text-[#F7F7F7]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-display text-lg font-bold text-white">{BUSINESS_CONFIG.name}</p>
          <p className="mt-1 text-xs text-[#B69A81]">{BUSINESS_CONFIG.hours}</p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm">
          <a href="#menu" className="text-[#F7F7F7]/85 transition-colors hover:text-white">
            Menú
          </a>
          <a
            href="#servicio-digital"
            className="text-[#B69A81] transition-colors hover:text-white"
          >
            Cotizar menú · WhatsApp {BUSINESS_CONFIG.quoteDisplayPhone}
          </a>
        </div>
      </div>
    </footer>
  );
}
