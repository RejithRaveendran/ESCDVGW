import { Compass, Eye, Handshake, Scale, ShieldCheck, Users } from 'lucide-react';
import { TIMELINE } from '@/content';
import { CheckList, CtaBand, IconTile, PageHero, Reveal, SectionHeading, Seo } from '@/components/ui';
import { IntermediaryDiagram, RolesPanel } from '@/components/blocks';

const TRUST = [
  { icon: ShieldCheck, title: 'Confidentiality', text: 'ISO/IEC 27001:2022-certified handling of your drawings, formulations and test data.' },
  { icon: Scale, title: 'Clear roles', text: 'ESC is the official agent of DVGW CERT in India. Certification decisions are taken by DVGW CERT GmbH alone.' },
  { icon: Users, title: 'Local and close', text: 'A contact in your time zone who understands Indian manufacturing and European requirements.' },
  { icon: Handshake, title: 'Long-term partnership', text: 'Our support continues after the certificate: surveillance, extensions, renewals and market entry.' },
];

export default function About() {
  return (
    <>
      <Seo title="About ESC – Official Agent of DVGW CERT GmbH in India" description="ESC Utility Services is the official agent of DVGW CERT GmbH in India and the local point of contact for Indian manufacturers seeking product certification for gas and drinking-water products." />
      <PageHero
        crumbs={[{ label: 'About' }]}
        eyebrow="About ESC"
        title="Official agent of DVGW CERT GmbH in India"
        text="ESC Utility Services Pvt. Ltd. is an Indo-German company. Our Certification & European Market Access division is the local point of contact for Indian manufacturers interested in DVGW CERT's product certification services."
        image="/images/technopark.webp"
        imageAlt="Yamuna building at Technopark, Trivandrum, home of the ESC office"
      />

      <section className="section">
        <div className="container-site grid gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Company overview" title="Your local point of contact for DVGW CERT" />
            <div className="mt-6 space-y-4 text-body">
              <p>
                ESC Utility Services Pvt. Ltd. is the official agent of DVGW CERT GmbH in India. Indian manufacturers of gas-related products and products in contact with drinking water can contact us locally for
                DVGW CERT's product certification services.
              </p>
              <p>
                The roles are clearly separated. ESC is your local point of contact: we explain the certification, support your application and documentation, and coordinate samples, testing and factory inspections.
                DVGW CERT GmbH is the certification body: it evaluates the results, takes the certification decision and issues the certificates.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <SectionHeading eyebrow="ESC Group background" title="Built on years of work with German utilities" />
            <div className="mt-6 space-y-4 text-body">
              <p>
                ESC grew out of the need of German utility companies for a dependable partner for data, back-office processes and software. Together with our sister and group companies in Germany, we have supported
                energy, gas and water utilities for many years, from our office at Technopark in Trivandrum.
              </p>
              <p>That experience in the German utility world is the foundation of our work as DVGW CERT's agent in India.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface section">
        <div className="container-site grid gap-6 md:grid-cols-2">
          <Reveal className="card p-8 md:p-10">
            <IconTile icon={Compass} />
            <h2 className="mt-5 text-h3">Our mission</h2>
            <p className="mt-3 text-body">
              To give Indian manufacturers simple, local access to DVGW CERT's product certification services, so that quality gas and drinking-water products reach the European market faster.
            </p>
          </Reveal>
          <Reveal delay={100} className="card p-8 md:p-10">
            <IconTile icon={Eye} />
            <h2 className="mt-5 text-h3">Our vision</h2>
            <p className="mt-3 text-body">To be the most trusted local point of contact in India for certification and market access in the European gas and water sectors.</p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Market access" title="Certification supports access to the European market" />
            <p className="mt-5 text-body">
              Product certification helps you demonstrate compliance with regulations, directives and standards, primarily for the European Union and secondarily for the German market. We help you understand what your target markets expect.
            </p>
            <CheckList className="mt-6" items={['Regulatory and technical compliance', 'Product safety, quality and hygiene', 'Market-specific approval requirements', 'Customer confidence and recognition']} />
          </Reveal>
          <Reveal delay={100}>
            <SectionHeading eyebrow="Industry experience" title="Focused on the gas and water value chain" />
            <p className="mt-5 text-body">
              Our team works with the products that European gas and water utilities buy every day, from gas appliances, valves and pressure regulators to PE pipes, water meters and treatment equipment.
            </p>
            <CheckList className="mt-6" items={['Gas appliances, valves and regulators', 'Gas pipes, fittings and hoses', 'Drinking-water valves, pipes and fittings', 'Pumps, water meters and treatment equipment']} />
          </Reveal>
        </div>
      </section>

      <section className="bg-surface section">
        <div className="container-site">
          <SectionHeading align="center" eyebrow="Clear roles" title="ESC as agent, DVGW CERT as certification body" />
          <RolesPanel className="mt-12" />
          <Reveal className="mt-14">
            <IntermediaryDiagram />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-site">
          <SectionHeading eyebrow="Our journey" title="From utility services to certification partner" />
          <ol className="relative mt-14 grid gap-10 md:grid-cols-5 md:gap-6">
            <span className="absolute left-0 right-0 top-[0.6rem] hidden h-px bg-line-strong md:block" aria-hidden />
            {TIMELINE.map((t, i) => (
              <Reveal as="li" key={t.title} delay={i * 80} className="relative pl-8 md:pl-0 md:pt-10">
                <span className={`absolute left-0 top-1 h-5 w-5 rounded-full border-4 md:top-0 ${i === TIMELINE.length - 1 ? 'border-red bg-white' : 'border-navy bg-white'}`} aria-hidden />
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-red">{t.label}</p>
                <h3 className="mt-2 text-base leading-snug">{t.title}</h3>
                <p className="mt-2 text-sm text-muted">{t.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-navy section">
        <div className="container-site">
          <SectionHeading light eyebrow="Why manufacturers trust ESC" title="Trust is earned in the details" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {TRUST.map((t) => (
              <div key={t.title} className="rounded-card border border-white/10 p-7">
                <t.icon className="h-6 w-6 text-red" strokeWidth={1.7} aria-hidden />
                <h3 className="mt-4 text-lg text-white">{t.title}</h3>
                <p className="mt-2 text-sm text-white/65">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
