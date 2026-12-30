import { Link } from 'react-router-dom';
import { ArrowRight, Award, BadgeCheck, Clock3, Download, Globe2, Handshake, Languages, Mail, MapPin, Phone, Users } from 'lucide-react';
import { CATEGORIES, COMMON_DOCUMENTS, COMPANY, FAQS, INDUSTRIES, MARKET_ACCESS, SECTORS } from '@/content';
import { Reveal, SectionHeading, Seo } from '@/components/ui';
import { FaqList, IntermediaryDiagram, ProcessStrip, ProductFinder, RolesPanel, SectorCards } from '@/components/blocks';
import { InquiryForm } from '@/components/InquiryForm';

const WHY_LOCAL = [
  { icon: Handshake, title: 'One local contact', text: 'A single contact in India for all questions about DVGW CERT product certification, from first enquiry to certificate.' },
  { icon: Clock3, title: 'Your time zone', text: 'Fast answers during Indian business hours, without waiting for replies from Europe.' },
  { icon: Languages, title: 'Indo-German team', text: 'We work in English, German and Indian languages, and understand both manufacturing cultures.' },
  { icon: Users, title: 'Local coordination', text: 'Samples, shipping and factory inspections in India are organised locally by ESC.' },
  { icon: Award, title: 'Certified information security', text: 'ESC is ISO/IEC 27001:2022 certified. Your drawings and test data are protected.' },
  { icon: BadgeCheck, title: 'Transparent progress', text: 'Track milestones, pending actions, inspections and documents in the secure ESC client portal.' },
];

const HOME_FAQS = ["What is ESC's relationship with DVGW CERT?", 'Which certification services are available?', 'How does certification support European market access?', 'How long does certification take?', 'What documents are required?', 'How can ESC help?'];

export default function Home() {
  return (
    <>
      <Seo
        title="DVGW CERT Product Certification in India – Official Agent"
        description="ESC Utility Services is the official agent of DVGW CERT GmbH in India: the local point of contact for Indian manufacturers seeking product certification for gas-related products and products in contact with drinking water, and access to the European market."
        path="/"
      />

      {/* ------------------------------------------------------------ hero */}
      <section className="relative overflow-hidden bg-white">
        <div className="container-site grid items-center gap-12 pt-12 pb-16 md:pt-16 md:pb-24 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="eyebrow">Official agent of DVGW CERT GmbH in India</p>
            <h1 className="mt-5 text-[2.25rem] leading-[1.08] tracking-tight md:text-display">Your Local Point of Contact for DVGW CERT Product Certification</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              ESC supports Indian manufacturers of gas-related products and products in contact with drinking water on their way to certification by DVGW CERT GmbH, and to access to the European market.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/contact?type=assessment" className="btn-primary px-7 py-3.5">
                Start Certification Enquiry <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/services" className="btn-secondary px-7 py-3.5">
                Certification Services
              </Link>
            </div>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-8">
              {[
                ['2', 'certification areas: gas and drinking water'],
                [String(CATEGORIES.length), 'product categories covered'],
                ['EU', 'market access, with Germany as a key market'],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-display text-2xl font-extrabold text-navy md:text-[1.75rem]">{v}</dd>
                  <dd className="mt-1 text-xs leading-snug text-muted">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-media bg-surface sm:aspect-[4/3] lg:aspect-[4/5]">
              <img src="/images/hero-valve.jpg" alt="Blue gate valve with handwheel in a German waterworks" className="absolute inset-0 h-full w-full object-cover object-[50%_65%]" fetchPriority="high" />
              <div className="absolute bottom-0 left-0 h-1.5 w-28 bg-red" aria-hidden />
            </div>
            <div className="card absolute -bottom-6 left-4 right-4 p-5 shadow-lift sm:left-auto sm:right-6 sm:w-80">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-red">ESC &amp; DVGW CERT</p>
              <p className="mt-2 font-display text-base font-bold leading-snug text-navy">ESC is your local contact. DVGW CERT GmbH is the certification body.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ 1. who is ESC + relationship */}
      <section className="bg-surface section">
        <div className="container-site">
          <SectionHeading
            eyebrow="ESC and DVGW CERT"
            title="Who we are and how we work with DVGW CERT"
            text="ESC Utility Services Pvt. Ltd. is the official agent of DVGW CERT GmbH in India. We are the local point of contact for Indian manufacturers interested in DVGW CERT's product certification services, while DVGW CERT GmbH remains the certification body."
          />
          <RolesPanel className="mt-12" />
          <Reveal className="mt-14">
            <IntermediaryDiagram />
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------ 2. certification services */}
      <section className="section">
        <div className="container-site">
          <div className="grid items-end gap-8 lg:grid-cols-2">
            <SectionHeading eyebrow="Product certification services" title="Two certification areas through DVGW CERT" />
            <p className="text-muted lg:pb-1">
              DVGW CERT GmbH certifies gas-related products and products in contact with drinking water. ESC is your local point of contact for both areas.
            </p>
          </div>
          <SectorCards className="mt-12" />
        </div>
      </section>

      {/* ------------------------------------------------------------ 3. market access */}
      <section className="bg-surface section">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHeading eyebrow="Market access" title="How certification supports access to the European market" />
            <p className="mt-5 text-body">{MARKET_ACCESS.definition}</p>
            <p className="mt-4 text-body">{MARKET_ACCESS.role}</p>
            <Link to="/market-access" className="link-arrow mt-6">
              Learn more about market access <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {MARKET_ACCESS.markets.map((m) => (
              <Reveal key={m.key} className="card p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-red">{m.label}</p>
                <h3 className="mt-2 flex items-center gap-2 text-lg">
                  <Globe2 className="h-5 w-5 text-red" aria-hidden /> {m.title}
                </h3>
                <p className="mt-3 text-sm text-muted">{m.text}</p>
              </Reveal>
            ))}
            <div className="sm:col-span-2">
              <ul className="grid gap-2 sm:grid-cols-2">
                {MARKET_ACCESS.dimensions.map((d) => (
                  <li key={d.key} className="rounded-card border border-line bg-white px-5 py-4">
                    <p className="text-sm font-semibold text-navy">{d.title}</p>
                    <p className="mt-1 text-xs text-muted">{d.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ 4. benefits of a local point of contact (dark) */}
      <section className="bg-navy section text-white">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
            <div>
              <SectionHeading light eyebrow="Why a local point of contact" title="How Indian manufacturers benefit from ESC" />
              <p className="mt-5 text-white/70">
                ESC Utility Services combines years of work with German utilities and a team in India. As DVGW CERT's agent, we make the certification process easier to follow for manufacturers in India.
              </p>
              <Link to="/about" className="btn-outline-light mt-8">
                About ESC <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-px overflow-hidden rounded-card bg-white/10 sm:grid-cols-2">
              {WHY_LOCAL.map((w) => (
                <div key={w.title} className="bg-navy p-7">
                  <w.icon className="h-6 w-6 text-red" strokeWidth={1.7} aria-hidden />
                  <h3 className="mt-4 text-lg text-white">{w.title}</h3>
                  <p className="mt-2 text-sm text-white/65">{w.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ products + finder */}
      <section className="section">
        <div className="container-site">
          <div className="grid items-start gap-12 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <SectionHeading eyebrow="Industries we serve" title="Products we cover" />
              {SECTORS.map((sec) => (
                <div key={sec.key} className="mt-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{sec.title}</p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {CATEGORIES.filter((c) => c.sector === sec.key).map((c) => (
                      <Link key={c.slug} to={`/certification-requirements/${c.slug}`} className="group flex items-center justify-between gap-3 rounded-card border border-line px-5 py-4 hover:border-navy">
                        <span className="text-sm font-semibold text-navy">{c.name}</span>
                        <ArrowRight className="h-4 w-4 shrink-0 text-red transition-transform group-hover:translate-x-1" />
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              <div className="mt-8 flex flex-wrap gap-2">
                {INDUSTRIES.filter((i) => i.group === 'other').map((i) => (
                  <span key={i.key} className="badge border border-line-strong bg-white px-3.5 py-1.5 text-sm text-navy">
                    {i.title}
                  </span>
                ))}
              </div>
            </div>
            <Reveal delay={120}>
              <ProductFinder />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ process */}
      <section className="bg-surface section">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Certification process" title="Ten clear stages from first enquiry to market access" />
            <Link to="/certification-process" className="btn-secondary">
              Explore the full process <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <Reveal className="mt-12">
            <ProcessStrip />
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------ documents */}
      <section className="section">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <SectionHeading eyebrow="What documents are needed?" title="Ten document groups form the core of every application" />
              <p className="mt-5 text-muted">Download a free checklist for your product category, or explore the requirements in our knowledge center.</p>
              <div className="mt-7 flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <a key={c.slug} href={`/api/checklists/${c.slug}.pdf`} className="btn-secondary px-3.5 py-2 text-xs">
                    <Download className="h-3.5 w-3.5" /> {c.name}
                  </a>
                ))}
              </div>
            </div>
            <ol className="grid gap-3 sm:grid-cols-2">
              {COMMON_DOCUMENTS.map((d, i) => (
                <li key={d.key} className="flex items-center gap-4 rounded-card border border-line px-5 py-4">
                  <span className="font-display text-sm font-bold text-red">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-sm font-semibold text-navy">{d.title}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ FAQ */}
      <section className="bg-surface section">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading eyebrow="Frequently asked questions" title="Answers for manufacturers" />
            <Link to="/faq" className="link-arrow mt-6">
              All questions <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <FaqList faqs={HOME_FAQS.map((q) => FAQS.find((f) => f.q === q)!).filter(Boolean)} />
        </div>
      </section>

      {/* ------------------------------------------------------------ contact */}
      <section className="section" id="contact">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHeading eyebrow="Contact" title="Talk to your local point of contact" text="Tell us about your products and target markets. We will reply within two working days and explain the certification route with DVGW CERT." />
            <ul className="mt-8 space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-red" aria-hidden />
                <span>
                  {COMPANY.addressLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-5 w-5 shrink-0 text-red" aria-hidden />
                <a href={`tel:${COMPANY.phone.replace(/[^+\d]/g, '')}`} className="font-medium text-navy hover:text-red">
                  {COMPANY.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="h-5 w-5 shrink-0 text-red" aria-hidden />
                <a href={`mailto:${COMPANY.email}`} className="font-medium text-navy hover:text-red">
                  {COMPANY.email}
                </a>
              </li>
            </ul>
          </div>
          <InquiryForm compact initialKind="assessment" />
        </div>
      </section>
    </>
  );
}
