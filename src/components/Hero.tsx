import { useState } from 'react';
import { Navigation, Utensils } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/menuData';

export function Hero() {
  const [bannerError, setBannerError] = useState(false);
  const [logoError, setLogoError] = useState(false);

  return (
    <section id="inicio" className="border-b border-[#27251F]/10 bg-white">
      <div className="mx-auto max-w-6xl px-0 sm:px-6 lg:px-8">
        {/* Facebook-style Cover Banner */}
        <div className="relative h-48 w-full overflow-hidden bg-[#27251F] sm:h-72 sm:rounded-b-2xl lg:h-80">
          {!bannerError ? (
            <img
              src={BUSINESS_CONFIG.heroBannerImage}
              alt="Especialidades a la parrilla y hamburguesas de El Gordito Food"
              referrerPolicy="no-referrer"
              onError={() => setBannerError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#27251F] to-[#2D2D2D]">
              <Utensils className="h-12 w-12 text-[#B69A81]" aria-hidden="true" />
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000000]/45 via-transparent to-transparent" />
        </div>

        {/* Facebook-style Profile Row: Circular Logo Left + Title + "Cómo llegar" button */}
        <div className="px-4 pb-6 sm:px-6 sm:pb-7">
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:gap-5">
              {/* Circular Profile Logo overlapping cover banner on the left */}
              <div className="-mt-14 relative z-10 h-28 w-28 shrink-0 overflow-hidden rounded-full border-4 border-white bg-[#27251F] shadow-md sm:-mt-16 sm:h-36 sm:w-36">
                {!logoError ? (
                  <img
                    src={BUSINESS_CONFIG.profileLogoImage}
                    alt={`Logo de ${BUSINESS_CONFIG.name}`}
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#27251F] text-[#B69A81]">
                    <Utensils className="h-10 w-10" aria-hidden="true" />
                  </div>
                )}
              </div>

              {/* Brand Name & Concise Description */}
              <div className="pb-1">
                <h1
                  className="font-display text-2xl font-bold tracking-tight text-[#27251F] sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  {BUSINESS_CONFIG.name}
                </h1>
                <p className="mt-1 text-sm text-[#2D2D2D] sm:text-base">
                  {BUSINESS_CONFIG.tagline}
                </p>
                <p className="mt-1 text-xs text-[#2D2D2D]/75">{BUSINESS_CONFIG.hours}</p>
              </div>
            </div>

            {/* Single Location Action Button: "Cómo llegar" */}
            <div className="flex items-center gap-3 pb-1 shrink-0">
              <a
                href={BUSINESS_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#27251F] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#264F36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#264F36] whitespace-nowrap"
              >
                <Navigation className="h-4 w-4 text-[#B69A81]" aria-hidden="true" />
                <span>Cómo llegar</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
