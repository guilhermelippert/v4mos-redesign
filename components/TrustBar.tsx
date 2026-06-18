"use client";

const partners = [
  "Meta Ads",
  "Google Ads",
  "HubSpot",
  "RD Station",
  "Shopify",
  "Salesforce",
  "Hotmart",
  "Analytics",
  "Looker",
  "Zapier",
  "CPL",
  "Tag Manager",
];

export default function TrustBar() {
  return (
    <section className="relative py-12 border-y border-bone/5 bg-ink-soft/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-center text-xs font-mono uppercase tracking-[0.25em] text-slate mb-8">
          Integra com a sua stack inteira
        </p>

        <div className="relative overflow-hidden">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-ink to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-ink to-transparent z-10 pointer-events-none" />

          <div className="flex w-max animate-marquee">
            {[...partners, ...partners].map((p, i) => (
              <div
                key={i}
                className="flex items-center gap-2 mx-8 text-slate-light hover:text-bone transition-colors"
              >
                <div className="w-2 h-2 rounded-sm bg-v4red/40 rotate-45" />
                <span className="font-display font-bold text-lg whitespace-nowrap">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
