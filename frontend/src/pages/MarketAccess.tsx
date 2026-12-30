import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, FileCheck2, Globe2, Scale, ShieldCheck, Store } from 'lucide-react';
import { MARKET_ACCESS } from '@/content';
import { CheckList, CtaBand, IconTile, PageHero, Reveal, SectionHeading, Seo } from '@/components/ui';
import { SectorCards } from '@/components/blocks';

const ICONS: Record<string, typeof Scale> = { regulatory: Scale, technical: FileCheck2, safety: ShieldCheck, market: Store, commercial: BadgeCheck };

export default function MarketAccess() {
  return (
    <>
      <Seo
        title="European Market Access through Product Certification"
        description="How product certification by DVGW CERT GmbH supports market access, primarily to the European Union and secondarily to the German market, for Indian manufacturers of gas and drinking-water products."
      />
      <PageHero
        crumbs={[{ label: 'Market Access' }]}
        eyebrow="Market access"
        title="Product certification as your route to the European market"
        text={MARKET_ACCESS.definition}
        image="/images/water-aerial.webp"
        imageAlt="Aerial view of water infrastructure"
      />

      <section className="section">
        <div className="container-site">
          <SectionHeading
            eyebrow="What market access involves"
            title="Five requirements for manufacturers in the gas and water industries"
            text="Market access is more than a certificate. For manufacturers of gas and drinking-water products it includes:"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {MARKET_ACCESS.dimensions.map((d, i) => (
              <Reveal key={d.key} delay={i * 60} className="card p-6">
                <IconTile icon={ICONS[d.key] ?? BadgeCheck} />
                <h3 className="mt-5 text-base">{d.title}</h3>
                <p className="mt-2 text-sm text-muted">{d.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface section">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="The role of certification" title="Primarily the European Union, secondarily the German market" />
            <p className="mt-5 text-body">{MARKET_ACCESS.role}</p>
            <CheckList
              className="mt-6"
              items={['Demonstrate compliance with regulations, directives and relevant standards', 'Verify product safety and reliability', 'Strengthen customer confidence and market recognition']}
            />
          </div>
          <div className="grid gap-5">
            {MARKET_ACCESS.markets.map((m) => (
              <Reveal key={m.key} className="card p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-red">{m.label} market</p>
                <h3 className="mt-2 flex items-center gap-2 text-lg">
                  <Globe2 className="h-5 w-5 text-red" aria-hidden /> {m.title}
                </h3>
                <p className="mt-3 text-sm text-muted">{m.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-site">
          <SectionHeading eyebrow="Certification services" title="Which certification supports your market access?" />
          <SectorCards className="mt-12" />
        </div>
      </section>

      <section className="bg-navy section text-white">
        <div className="container-site grid gap-10 lg:grid-cols-2">
          <SectionHeading light eyebrow="For Indian manufacturers" title="How ESC helps you reach the European market" />
          <div>
            <p className="text-white/70">
              As the official agent of DVGW CERT GmbH in India, ESC is your local point of contact. We help you identify the certification you need for your target markets, support your application and
              coordinate the certification with DVGW CERT, so that your products can be introduced, distributed and sold in Europe.
            </p>
            <Link to="/services" className="btn-outline-light mt-8">
              Our certification services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
