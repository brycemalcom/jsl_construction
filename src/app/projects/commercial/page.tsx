import { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { LogoGrid } from "@/components/blocks/LogoGrid";
import { ContactCTA } from "@/components/blocks/ContactCTA";
import { PROJECTS, SERVICES } from "@/content/siteContent";
import { Building2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Commercial Projects",
  description: "Explore JSL Construction's commercial projects including office upgrades, apartment renovations, shopping center improvements, and more.",
};

export default function CommercialProjectsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-jsl-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-commercial" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-commercial)" />
          </svg>
        </div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-jsl-red/20 rounded-full blur-[128px]" />
        
        <Container className="relative">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
              <Link href="/projects" className="hover:text-white transition-colors">
                Projects
              </Link>
              <span>/</span>
              <span className="text-white">Commercial</span>
            </div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-jsl-red rounded-xl flex items-center justify-center">
                <Building2 className="w-7 h-7 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
                Commercial Projects
              </h1>
            </div>
            <p className="mt-6 text-xl text-gray-400 leading-relaxed">
              {SERVICES.commercial.description}
            </p>
          </div>
        </Container>
      </section>

      {/* Client Logos with Galleries */}
      <LogoGrid
        title="Our Commercial Clients"
        subtitle="Click on a client to view project photos"
        clients={PROJECTS.commercialClients}
        partners={PROJECTS.commercialPartners}
        basePath="/projects/commercial"
      />

      {/* Services List */}
      <section className="py-24 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-jsl-black mb-6">
              Commercial Services
            </h2>
            <p className="text-jsl-gray text-lg mb-12">
              Our experienced team handles commercial projects of all sizes, delivering quality results on time and on budget.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 text-left">
              {[
                "Office Renovations",
                "Retail Buildouts",
                "Restaurant Construction",
                "Apartment Renovations",
                "Shopping Center Improvements",
                "Medical Office Buildouts",
                "Warehouse Conversions",
                "ADA Compliance Upgrades",
              ].map((service) => (
                <div
                  key={service}
                  className="flex items-center gap-3 p-4 bg-jsl-gray-light rounded-xl"
                >
                  <div className="w-2 h-2 bg-jsl-red rounded-full" />
                  <span className="font-medium text-jsl-charcoal">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
