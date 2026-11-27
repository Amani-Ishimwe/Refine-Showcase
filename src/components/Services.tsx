import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  SERVICE_CATEGORIES,
  SERVICE_PACKAGES,
  CURRENCY_CONFIG,
  PROFILE_CONFIG,
} from '../constants';

type CurrencyCode = keyof typeof CURRENCY_CONFIG.rates;

interface ServicesProps {
  showFullComparison?: boolean;
}

const Services: React.FC<ServicesProps> = () => {
  const [currency, setCurrency] = useState<CurrencyCode>(CURRENCY_CONFIG.default);

  const formatPrice = (usdAmount: number, billingPeriod?: string) => {
    const rateObj = CURRENCY_CONFIG.rates[currency];
    const converted = Math.round(usdAmount * rateObj.rate);
    const formatted =
      currency === 'RWF'
        ? `RWF ${converted.toLocaleString()}`
        : `${rateObj.symbol}${converted.toLocaleString()}`;
    return billingPeriod ? `${formatted}${billingPeriod}` : formatted;
  };

  return (
    <section id="services" className="section-padding">
      <div className="editorial-container space-y-16">
        {/* Main Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="label">05 · Services & Pricing</span>
            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-fg leading-[1.12]">
              Capabilities and transparent pricing.
            </h2>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              From targeted UI/UX design sprints to full-stack product engineering, select an engagement model tailored to your stage.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link to="/services" className="skeuo-btn-secondary">
              <span>All Services</span>
              <span>→</span>
            </Link>
            <Link to="/pricing" className="skeuo-btn">
              <span>Compare Packages</span>
              <span>→</span>
            </Link>
          </div>
        </div>

        {/* Service categories as a compact index */}
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <h3 className="text-lg sm:text-xl font-bold text-fg">
              What you can hire me to do.
            </h3>
            <span className="text-xs text-muted font-bold">
              7 Capabilities
            </span>
          </div>

          <div className="border-t border-border">
            {SERVICE_CATEGORIES.map((category) => (
              <Link
                key={category.id}
                to={`/services/${category.id}`}
                className="group grid grid-cols-[2.5rem_1fr_auto] sm:grid-cols-[3rem_minmax(0,1fr)_minmax(9rem,0.6fr)_auto] gap-3 sm:gap-6 items-center py-4 border-b border-border hover:bg-surface/50 transition-colors"
              >
                <span className="font-mono text-xs text-muted">{category.number}</span>
                <span><span className="block text-base font-bold text-fg group-hover:translate-x-1 transition-transform">{category.title}</span><span className="block text-xs text-muted mt-1">{category.shortSummary}</span></span>
                <span className="hidden sm:block text-xs text-muted">{category.estimatedTimeline}<br /><span className="text-fg">{category.startingPriceNote}</span></span>
                <span className="text-sm text-muted group-hover:text-fg">↗</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Pricing as one comparison sheet, with one highlighted package */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-3 border-b border-border">
            <h3 className="text-lg sm:text-xl font-bold text-fg">
              Clear packages for every stage.
            </h3>

            {/* Tactile Currency Switcher (Navigation Button Height) */}
            <div className="skeuo-inset p-1 inline-flex items-center gap-1 self-start sm:self-auto">
              {(Object.keys(CURRENCY_CONFIG.rates) as CurrencyCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  className={`cursor-pointer ${
                    currency === code
                      ? 'skeuo-btn'
                      : 'h-9 px-3 text-xs text-muted hover:text-fg font-bold rounded-lg'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-border">
            {SERVICE_PACKAGES.map((pkg) => (
              <article
                key={pkg.id}
                className={`grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(9rem,0.5fr)_auto] gap-3 sm:gap-6 py-5 border-b border-border ${pkg.isFlagship ? 'sky-gradient-subtle px-4 -mx-4 rounded-xl' : ''}`}
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] uppercase tracking-wider text-muted font-bold">
                      {pkg.number} · {pkg.tagline}
                    </span>
                    {pkg.isFlagship && (
                      <span className="px-2.5 py-0.5 rounded-md bg-[#42b4e6] text-[#071924] text-[10px] uppercase font-bold">
                        Flagship
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-fg">{pkg.name}</h3>
                  </div>

                  <p className="text-xs text-muted leading-relaxed">{pkg.includes.join(' · ')}</p>
                </div>
                <div className="sm:self-center">
                  <div className="text-2xl font-bold text-fg">{formatPrice(pkg.priceUSD, pkg.billingPeriod)}</div>
                  <span className="text-[11px] text-muted">{pkg.bestFor} · {pkg.estimatedDuration}</span>
                </div>
                <div className="sm:self-center">
                  <a
                    href={PROFILE_CONFIG.contact.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={pkg.isFlagship ? 'sky-btn' : 'text-xs text-muted hover:text-fg px-3 py-2 inline-flex items-center gap-1'}
                  >
                    <span>{pkg.isFlagship ? 'Book a Call' : 'Discuss'}</span>
                    <span>↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
