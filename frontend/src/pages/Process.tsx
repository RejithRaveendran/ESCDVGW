import { CtaBand, PageHero, SectionHeading, Seo } from '@/components/ui';
import { ProcessStrip, ProcessTimeline } from '@/components/blocks';

export default function Process() {
  return (
    <>
      <Seo
        title="The DVGW CERT Certification Process in 10 Stages"
        description="From first enquiry with ESC to product testing, factory inspection, the certification decision by DVGW CERT and access to the European market: the certification process in 10 stages."
      />
      <PageHero
        crumbs={[{ label: 'Certification process' }]}
        eyebrow="Certification process"
        title="Ten stages from first enquiry to European market access"
        text="At every stage you know what happens and who is responsible: ESC as your local point of contact, or DVGW CERT GmbH as the certification body. You can track it all in the ESC client portal."
        image="/images/pipes.jpg"
        imageAlt="Engineers joining a ductile iron water pipe"
      />
      <section className="bg-surface py-14">
        <div className="container-site">
          <ProcessStrip />
        </div>
      </section>
      <section className="section">
        <div className="container-site">
          <SectionHeading eyebrow="Stage by stage" title="What happens at each stage" text="Durations are indicative and depend on your product, the completeness of your documentation and laboratory capacity." />
          <div className="mt-16 max-w-5xl">
            <ProcessTimeline />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
