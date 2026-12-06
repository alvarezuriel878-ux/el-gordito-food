import { MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/menuData';

export function ServiceShowcase() {
  const clientInquiryText = encodeURIComponent(
    'Hola, vi el menú digital de muestra (El Gordito Food) y quiero cotizar un menú online con pedidos por WhatsApp para mi negocio.'
  );

  return (
    <section
      id="servicio-digital"
      className="border-t border-[#27251F]/10 bg-white py-12 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 rounded-2xl bg-[#264F36] p-6 text-white sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#B69A81]">
              Muestra comercial · Servicio de Menús Digitales
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              ¿Quieres un menú online así para tu restaurante o negocio?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#F7F7F7]/90">
              Tus clientes exploran tu carta con fotos reales, arman su pedido en el carrito y
              te envían la orden ordenada directo a tu WhatsApp, sin intermediarios ni
              comisiones por venta.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={`https://wa.me/${BUSINESS_CONFIG.quoteWhatsappPhone}?text=${clientInquiryText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#B69A81] px-6 py-3 text-sm font-bold text-[#27251F] transition-colors duration-150 hover:bg-[#c5ac95] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Cotizar por WhatsApp · {BUSINESS_CONFIG.quoteDisplayPhone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
