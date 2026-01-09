import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { ContactCTA } from "@/components/blocks/ContactCTA";
import { FINANCE } from "@/content/siteContent";
import { CheckCircle2, CreditCard, Building2, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Financing Options",
  description: "Explore flexible financing options for your construction project. Partner with US Bank and Lend Home Improvements for competitive rates and easy approval.",
};

export default function FinancePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-jsl-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-finance" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-finance)" />
          </svg>
        </div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-jsl-red/20 rounded-full blur-[128px]" />
        
        <Container className="relative">
          <div className="max-w-3xl">
            <span className="text-jsl-red font-semibold uppercase tracking-wide text-sm">
              Financing
            </span>
            <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Flexible <span className="text-jsl-red">Financing Options</span>
            </h1>
            <p className="mt-6 text-xl text-gray-400 leading-relaxed">
              {FINANCE.pageDescription}
            </p>
          </div>
        </Container>
      </section>

      {/* Financing Options */}
      <section className="py-24 bg-white">
        <Container>
          <SectionHeading
            title="Choose Your Financing Partner"
            subtitle="We've partnered with trusted lenders to make your project affordable"
          />

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* US Bank Card */}
            <div className="bg-white rounded-2xl border-2 border-gray-100 p-8 hover:border-jsl-red hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-jsl-red/10 rounded-xl flex items-center justify-center">
                  <Building2 className="w-7 h-7 text-jsl-red" />
                </div>
                <h3 className="text-2xl font-bold text-jsl-black">{FINANCE.usBank.title}</h3>
              </div>

              <ul className="space-y-3 mb-8">
                {FINANCE.usBank.bullets.map((bullet, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-jsl-red flex-shrink-0 mt-0.5" />
                    <span className="text-jsl-gray">{bullet}</span>
                  </li>
                ))}
              </ul>

              <a
                href={FINANCE.usBank.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full px-6 py-4 bg-jsl-red text-white rounded-xl font-bold hover:bg-jsl-red-dark transition-colors"
              >
                Apply Now
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Lend Card */}
            <div className="bg-white rounded-2xl border-2 border-gray-100 p-8 hover:border-jsl-red hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-jsl-red/10 rounded-xl flex items-center justify-center">
                  <CreditCard className="w-7 h-7 text-jsl-red" />
                </div>
                <h3 className="text-2xl font-bold text-jsl-black">{FINANCE.lend.title}</h3>
              </div>

              <ul className="space-y-3 mb-8">
                {FINANCE.lend.bullets.map((bullet, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-jsl-red flex-shrink-0 mt-0.5" />
                    <span className="text-jsl-gray">{bullet}</span>
                  </li>
                ))}
              </ul>

              <a
                href={FINANCE.lend.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full px-6 py-4 bg-jsl-red text-white rounded-xl font-bold hover:bg-jsl-red-dark transition-colors"
              >
                Apply Now
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Disclosure */}
      <section className="py-12 bg-jsl-gray-light">
        <Container size="narrow">
          <Accordion title="Important Disclosures">
            <p>{FINANCE.disclosure}</p>
          </Accordion>
        </Container>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <Container size="narrow">
          <SectionHeading
            title="Financing FAQ"
            subtitle="Common questions about our financing options"
          />

          <div className="space-y-4">
            <Accordion title="How do I know if I qualify for financing?">
              <p>
                Qualification depends on your credit history and financial situation. Both of our 
                financing partners offer quick pre-approval processes with soft credit pulls that 
                won&apos;t affect your credit score until you formally apply.
              </p>
            </Accordion>

            <Accordion title="Can I use financing for any type of project?">
              <p>
                Yes! Our financing options cover all project types including kitchen remodels, 
                bathroom renovations, roofing, windows, room additions, ADUs, and more. Contact 
                us to discuss your specific project needs.
              </p>
            </Accordion>

            <Accordion title="How long does the approval process take?">
              <p>
                Lend Home Improvements offers approvals in seconds. US Bank typically provides 
                decisions within 1-2 business days. The exact timeline may vary based on your 
                application and verification requirements.
              </p>
            </Accordion>

            <Accordion title="Are there any hidden fees?">
              <p>
                Lend Home Improvements has no origination or closing fees and no prepayment 
                penalties. US Bank terms vary by loan type. We recommend reviewing all terms 
                and conditions with the lender before finalizing your application.
              </p>
            </Accordion>
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}


