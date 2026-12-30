import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES } from '@/content';
import { CtaBand, IconTile, PageHero, Reveal, SERVICE_ICONS, SectionHeading, Seo } from '@/components/ui';
import { RolesPanel, SectorCards } from '@/components/blocks';

export default function Services() {
  return (
    <>
      <Seo
        title="Certification Services – Gas & Drinking Water | DVGW CERT Agent in India"
        description="Product certification by DVGW CERT GmbH for gas-related products (type examination, EU/CE conformity assessment, DVGW/DIN standards, H₂-Ready) and products in contact with drinking water (hygiene certification, type examination), with ESC as your local point of contact in India."
      />
      <PageHero
        crumbs={[{ label: 'Certification Services' }]}
        eyebrow="Product certification services"
        title="DVGW CERT product certification, with a local point of contact in India"
        text="DVGW CERT GmbH offers product certification for gas-related products and for products in contact with drinking water. As the official agent of DVGW CERT in India, ESC supports you throughout."
        image="/images/lab.jpg"
        imageAlt="Laboratory technician holding a test sample"
      />

      {/* ------------------------------------------------------------ the two certification areas */}
      <section className="section">
        <div className="container-site">
          <SectionHeading
            eyebrow="Certification by DVGW CERT GmbH"
            title="Two certification areas"
            text="Certification is carried out by DVGW CERT GmbH, the certification body. The certification and standards that apply to your product are confirmed by DVGW CERT."
          />
          <SectorCards className="mt-12" />
        </div>
      </section>

      {/* ------------------------------------------------------------ roles */}
      <section className="bg-surface section">
        <div className="container-site">
          <SectionHeading eyebrow="Clear roles" title="ESC as agent, DVGW CERT as certification body" />
          <RolesPanel className="mt-12" />
        </div>
      </section>

      {/* ------------------------------------------------------------ ESC local support */}
      <section className="section">
        <div className="container-site">
          <SectionHeading
            eyebrow="How ESC supports you"
            title="Your local point of contact, from enquiry to certificate"
            text="As the official agent of DVGW CERT GmbH in India, ESC is the first contact for Indian manufacturers and supports them at every stage."
          />
          <nav aria-label="Services" className="mt-10 mb-12 flex flex-wrap gap-2">
            {SERVICES.map((s) => (
              <a key={s.key} href={`#${s.key}`} className="rounded-full border border-line-strong px-3.5 py-1.5 text-xs font-semibold text-navy hover:border-navy">
                {s.title}
              </a>
            ))}
          </nav>
          <div className="grid gap-6 md:grid-cols-2">
            {SERVICES.map((s, i) => {
              const Icon = SERVICE_ICONS[s.icon];
              return (
                <Reveal key={s.key} delay={(i % 2) * 80} className="h-full">
                  <article id={s.key} className="card flex h-full scroll-mt-28 flex-col p-8">
                    <div className="flex items-start justify-between gap-4">
                      <IconTile icon={Icon} />
                      <span className="font-display text-sm font-bold text-line-strong">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <h3 className="mt-6 text-[1.35rem] leading-snug">{s.title}</h3>
                    <p className="mt-3 text-muted">{s.short}</p>
                    <ul className="mt-6 grid gap-2.5 border-t border-line pt-6 sm:grid-cols-2">
                      {s.points.map((p) => (
                        <li key={p} className="flex gap-2 text-sm">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-red" aria-hidden />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <div className="mt-10 flex flex-wrap gap-6">
            <Link to="/certification-process" className="link-arrow">
              See the 10-stage certification process <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/market-access" className="link-arrow">
              How certification supports market access <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
