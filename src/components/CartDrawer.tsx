import { FormEvent, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Store,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { BUSINESS_CONFIG, formatCurrency, MenuItem } from '../data/menuData';

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

export type DeliveryMode = 'pickup' | 'delivery';
export type PaymentMethod = 'Efectivo' | 'Transferencia';

interface CartDrawerProps {
  isOpen: boolean;
  entries: CartEntry[];
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  entries,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Efectivo');
  const [orderNotes, setOrderNotes] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copiedOrder, setCopiedOrder] = useState(false);

  const whatsappAnchorRef = useRef<HTMLAnchorElement | null>(null);

  const subtotal = useMemo(
    () => entries.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0),
    [entries]
  );

  const deliveryFee =
    entries.length > 0 && deliveryMode === 'delivery' ? BUSINESS_CONFIG.deliveryCost : 0;

  const total = subtotal + deliveryFee;

  const buildWhatsAppMessage = () => {
    const lines: string[] = [
      `*NUEVO PEDIDO — ${BUSINESS_CONFIG.name.toUpperCase()}*`,
      '------------------------------',
      `*Cliente:* ${customerName.trim()}`,
      `*Modalidad:* ${
        deliveryMode === 'delivery' ? 'Delivery a domicilio' : 'Retiro en el local'
      }`,
    ];

    if (deliveryMode === 'delivery') {
      lines.push(`*Dirección de entrega:* ${deliveryAddress.trim()}`);
    }

    lines.push(`*Método de pago:* ${paymentMethod}`);

    if (orderNotes.trim()) {
      lines.push(`*Notas:* ${orderNotes.trim()}`);
    }

    lines.push('', '*Detalle del pedido:*');
    entries.forEach(({ item, quantity }) => {
      const lineTotal = item.price * quantity;
      lines.push(
        `• ${quantity}x ${item.name} (${formatCurrency(item.price)} c/u) = ${formatCurrency(
          lineTotal
        )}`
      );
    });

    lines.push('------------------------------');
    lines.push(`*Subtotal productos:* ${formatCurrency(subtotal)}`);
    if (deliveryMode === 'delivery') {
      lines.push(`*Costo de delivery:* ${formatCurrency(BUSINESS_CONFIG.deliveryCost)}`);
    } else {
      lines.push(`*Costo de delivery:* ${formatCurrency(0)} (Retiro en local)`);
    }
    lines.push(`*TOTAL A PAGAR:* ${formatCurrency(total)}`);

    return lines.join('\n');
  };

  const whatsappHref = useMemo(() => {
    const text = submittedMessage ?? buildWhatsAppMessage();
    return `https://wa.me/${BUSINESS_CONFIG.whatsappPhone}?text=${encodeURIComponent(text)}`;
  }, [
    submittedMessage,
    customerName,
    deliveryMode,
    deliveryAddress,
    paymentMethod,
    orderNotes,
    entries,
    subtotal,
    total,
  ]);

  const handleSubmitOrder = (e: FormEvent) => {
    e.preventDefault();
    if (entries.length === 0) {
      setValidationError('Agrega al menos un platillo al carrito para enviar tu pedido.');
      return;
    }
    if (!customerName.trim()) {
      setValidationError('Por favor escribe tu nombre para identificar la orden.');
      return;
    }
    if (deliveryMode === 'delivery' && !deliveryAddress.trim()) {
      setValidationError(
        'Por favor ingresa tu dirección o punto de referencia para el delivery.'
      );
      return;
    }

    setValidationError(null);
    const message = buildWhatsAppMessage();
    setSubmittedMessage(message);

    window.requestAnimationFrame(() => {
      whatsappAnchorRef.current?.click();
    });
  };

  const handleCopyMessage = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopiedOrder(true);
      window.setTimeout(() => setCopiedOrder(false), 2000);
    } catch {
      setCopiedOrder(false);
    }
  };

  const handleResetAfterOrder = () => {
    setSubmittedMessage(null);
    onClearCart();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#000000]/55 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 flex h-full w-full max-w-lg flex-col bg-[#F7F7F7] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#27251F]/10 bg-white px-5 py-4">
          <div>
            <h2
              id="cart-drawer-title"
              className="font-display text-xl font-bold text-[#27251F]"
            >
              Tu Pedido
            </h2>
            <p className="text-xs text-[#2D2D2D]/75">{BUSINESS_CONFIG.name}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar carrito"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#27251F]/12 text-[#27251F] transition-colors hover:bg-[#F7F7F7] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {submittedMessage ? (
            <div className="space-y-5">
              <div className="rounded-xl border border-[#264F36] bg-[#264F36]/8 p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#264F36]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#27251F]">
                      ¡Pedido listo para WhatsApp!
                    </h3>
                    <p className="mt-1 text-sm text-[#2D2D2D]">
                      Si WhatsApp no se abrió automáticamente, pulsa el botón verde de abajo o
                      copia el resumen del pedido.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#B69A81]/60 bg-white p-4">
                <p className="mb-2 text-xs font-semibold text-[#264F36]">
                  Mensaje generado automáticamente:
                </p>
                <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#27251F]">
                  {submittedMessage}
                </pre>
              </div>

              <div className="space-y-2.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#264F36] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1e3f2b]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Abrir WhatsApp y enviar pedido</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-[#27251F]/15 bg-white px-4 py-2.5 text-sm font-medium text-[#27251F] hover:bg-[#B69A81]/15 cursor-pointer"
                >
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {copiedOrder ? 'Detalle copiado al portapapeles' : 'Copiar texto del pedido'}
                  </span>
                </button>

                <div className="flex items-center justify-between pt-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setSubmittedMessage(null)}
                    className="font-medium text-[#2D2D2D] underline underline-offset-4 hover:text-[#27251F] cursor-pointer"
                  >
                    Editar pedido
                  </button>
                  <button
                    type="button"
                    onClick={handleResetAfterOrder}
                    className="font-semibold text-[#264F36] underline underline-offset-4 hover:text-[#1e3f2b] cursor-pointer"
                  >
                    Vaciar carrito y cerrar
                  </button>
                </div>
              </div>
            </div>
          ) : entries.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#B69A81]/50 bg-[#B69A81]/15">
                <ShoppingBag className="h-7 w-7 text-[#27251F]" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-[#27251F]">
                Tu carrito está vacío
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-[#2D2D2D]/80">
                Agrega tus platillos favoritos del menú para armar tu pedido y enviarlo por
                WhatsApp.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 inline-flex min-h-[42px] items-center rounded-lg bg-[#264F36] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1e3f2b] cursor-pointer"
              >
                Ir al menú
              </button>
            </div>
          ) : (
            <form id="whatsapp-order-form" onSubmit={handleSubmitOrder} className="space-y-6">
              {/* Itemized List */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#2D2D2D]">
                    Productos seleccionados ({entries.reduce((acc, e) => acc + e.quantity, 0)})
                  </span>
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="text-xs font-medium text-[#2D2D2D]/70 underline underline-offset-2 hover:text-[#27251F] cursor-pointer"
                  >
                    Vaciar todo
                  </button>
                </div>

                <ul className="divide-y divide-[#27251F]/10 rounded-xl border border-[#27251F]/10 bg-white">
                  {entries.map(({ item, quantity }) => (
                    <li key={item.id} className="flex items-center justify-between gap-3 p-3.5">
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-sm font-semibold text-[#27251F]">
                          {item.name}
                        </p>
                        <p className="mt-0.5 font-mono text-xs text-[#2D2D2D]/75 tabular-nums">
                          {formatCurrency(item.price)} c/u · Subtotal{' '}
                          <span className="font-semibold text-[#27251F]">
                            {formatCurrency(item.price * quantity)}
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <div className="inline-flex items-center rounded-lg border border-[#27251F]/15 bg-[#F7F7F7] p-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            aria-label={`Disminuir cantidad de ${item.name}`}
                            className="flex h-8 w-8 items-center justify-center rounded text-[#27251F] hover:bg-white cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="min-w-[1.5rem] text-center font-mono text-xs font-semibold text-[#27251F] tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            aria-label={`Aumentar cantidad de ${item.name}`}
                            className="flex h-8 w-8 items-center justify-center rounded text-[#27251F] hover:bg-white cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Eliminar ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#2D2D2D]/60 transition-colors hover:bg-[#27251F]/8 hover:text-[#27251F] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Customer Details */}
              <div className="space-y-3.5">
                <div>
                  <label
                    htmlFor="customer-name"
                    className="block text-xs font-semibold text-[#27251F]"
                  >
                    Tu nombre *
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ej: Carlos Mendoza"
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-[#27251F]/15 bg-white px-3.5 py-2 text-sm text-[#27251F] placeholder:text-[#2D2D2D]/45 focus:border-[#264F36] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="payment-method"
                      className="block text-xs font-semibold text-[#27251F]"
                    >
                      Forma de pago
                    </label>
                    <select
                      id="payment-method"
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                      className="mt-1.5 min-h-[42px] w-full rounded-lg border border-[#27251F]/15 bg-white px-3 py-2 text-sm text-[#27251F] focus:border-[#264F36] focus:outline-none"
                    >
                      <option value="Efectivo">Efectivo contra entrega</option>
                      <option value="Transferencia">Transferencia bancaria</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="order-notes"
                      className="block text-xs font-semibold text-[#27251F]"
                    >
                      Notas (opcional)
                    </label>
                    <input
                      id="order-notes"
                      type="text"
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                      placeholder="Sin cebolla, salsa aparte..."
                      className="mt-1.5 min-h-[42px] w-full rounded-lg border border-[#27251F]/15 bg-white px-3.5 py-2 text-sm text-[#27251F] placeholder:text-[#2D2D2D]/45 focus:border-[#264F36] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery vs Local Pickup Question — ONLY inside cart right before sending order */}
              <div className="space-y-3 border-t border-[#27251F]/10 pt-4">
                <p className="text-sm font-semibold text-[#27251F]">
                  ¿Cómo deseas recibir tu pedido?
                </p>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2" role="radiogroup">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={deliveryMode === 'pickup'}
                    onClick={() => {
                      setDeliveryMode('pickup');
                      setValidationError(null);
                    }}
                    className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                      deliveryMode === 'pickup'
                        ? 'border-[#264F36] bg-[#264F36]/10'
                        : 'border-[#27251F]/15 bg-white hover:border-[#B69A81]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#27251F]">
                        <Store className="h-4 w-4 text-[#264F36]" aria-hidden="true" />
                        Retirar en local
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#264F36]">Gratis</span>
                    </div>
                    <span className="mt-1 text-xs text-[#2D2D2D]/80">
                      Recoges tu orden en el local
                    </span>
                  </button>

                  <button
                    type="button"
                    role="radio"
                    aria-checked={deliveryMode === 'delivery'}
                    onClick={() => {
                      setDeliveryMode('delivery');
                      setValidationError(null);
                    }}
                    className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                      deliveryMode === 'delivery'
                        ? 'border-[#264F36] bg-[#264F36]/10'
                        : 'border-[#27251F]/15 bg-white hover:border-[#B69A81]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#27251F]">
                        <Truck className="h-4 w-4 text-[#264F36]" aria-hidden="true" />
                        Delivery
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#27251F] tabular-nums">
                        + {formatCurrency(BUSINESS_CONFIG.deliveryCost)}
                      </span>
                    </div>
                    <span className="mt-1 text-xs text-[#2D2D2D]/80">
                      Envío a domicilio
                    </span>
                  </button>
                </div>

                {deliveryMode === 'delivery' && (
                  <div className="space-y-3">
                    <div
                      role="status"
                      className="rounded-xl border border-[#264F36]/35 bg-[#B69A81]/20 p-3.5 text-xs leading-relaxed text-[#27251F]"
                    >
                      <p className="font-semibold text-[#264F36]">
                        Costo de envío (Delivery)
                      </p>
                      <p className="mt-0.5">
                        El costo del delivery es de{' '}
                        <strong className="font-mono font-semibold tabular-nums">
                          {formatCurrency(BUSINESS_CONFIG.deliveryCost)}
                        </strong>{' '}
                        y ya se sumó automáticamente al total de tu cuenta.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="delivery-address"
                        className="block text-xs font-semibold text-[#27251F]"
                      >
                        Dirección exacta / punto de referencia *
                      </label>
                      <textarea
                        id="delivery-address"
                        rows={2}
                        required
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        placeholder="Ej: Del Parque Central 2 cuadras al este, portón café"
                        className="mt-1.5 w-full rounded-lg border border-[#27251F]/15 bg-white px-3.5 py-2 text-sm text-[#27251F] placeholder:text-[#2D2D2D]/45 focus:border-[#264F36] focus:outline-none"
                      />
                    </div>
                  </div>
                )}
              </div>

              {validationError && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-700/25 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-900"
                >
                  {validationError}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Hidden anchor used to launch WhatsApp cleanly without window.open */}
        <a
          ref={whatsappAnchorRef}
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
        >
          Abrir WhatsApp
        </a>

        {/* Drawer Footer Totals & Primary CTA */}
        {entries.length > 0 && !submittedMessage && (
          <div className="border-t border-[#27251F]/12 bg-white px-5 py-4">
            <dl className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-[#2D2D2D]">
                <dt>Subtotal productos</dt>
                <dd className="font-mono tabular-nums">{formatCurrency(subtotal)}</dd>
              </div>
              <div className="flex items-center justify-between text-[#2D2D2D]">
                <dt>
                  {deliveryMode === 'delivery'
                    ? 'Delivery a domicilio'
                    : 'Retiro en el local'}
                </dt>
                <dd className="font-mono tabular-nums">
                  {deliveryMode === 'delivery'
                    ? formatCurrency(BUSINESS_CONFIG.deliveryCost)
                    : formatCurrency(0)}
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-[#27251F]/10 pt-2 text-base font-bold text-[#27251F]">
                <dt>Total a pagar</dt>
                <dd className="font-mono text-lg text-[#264F36] tabular-nums">
                  {formatCurrency(total)}
                </dd>
              </div>
            </dl>

            <button
              type="submit"
              form="whatsapp-order-form"
              className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#264F36] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1e3f2b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#264F36] cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Enviar pedido por WhatsApp</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
