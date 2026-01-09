import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ContactCTA } from "@/components/blocks/ContactCTA";
import { PROJECTS, SERVICES } from "@/content/siteContent";
import { Factory, Building2, Wrench, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Industrial Projects",
  description: "Explore JSL Construction's industrial projects including warehouses, factory buildings, storage facilities, and large-scale construction.",
};

export default function IndustrialProjectsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-jsl-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-industrial" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-industrial)" />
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
              <span className="text-white">Industrial</span>
            </div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-jsl-red rounded-xl flex items-center justify-center">
                <Factory className="w-7 h-7 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
                Industrial Projects
              </h1>
            </div>
            <p className="mt-6 text-xl text-gray-400 leading-relaxed">
              {SERVICES.industrial.description}
            </p>
          </div>
        </Container>
      </section>

      {/* Industrial Partners Section */}
      <section className="py-24 bg-jsl-gray-light">
        <Container>
          <div className="text-center mb-16">
            <span className="text-jsl-red font-semibold text-sm uppercase tracking-wider">
              Trusted Partnerships
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-jsl-black mt-3 mb-4">
              Powering Industry Leaders
            </h2>
            <p className="text-lg text-jsl-gray max-w-2xl mx-auto">
              We&apos;re proud to partner with major industrial companies, delivering large-scale 
              construction solutions that meet the demanding standards of warehouse, utility, 
              and manufacturing facilities.
            </p>
          </div>

          {/* Partner Logos Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {PROJECTS.industrialPartners.map((partner) => (
              <div
                key={partner.name}
                className="bg-white rounded-2xl p-10 flex items-center justify-center h-44 shadow-sm hover:shadow-lg transition-shadow duration-300 group"
              >
                <Image
                  src={partner.logoSrc}
                  alt={partner.name}
                  width={200}
                  height={100}
                  className="max-h-24 w-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>

          {/* Stats or features */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-12 h-12 bg-jsl-red/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Building2 className="w-6 h-6 text-jsl-red" />
              </div>
              <div className="font-bold text-2xl text-jsl-black">100+</div>
              <div className="text-sm text-jsl-gray">Industrial Projects</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-jsl-red/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Factory className="w-6 h-6 text-jsl-red" />
              </div>
              <div className="font-bold text-2xl text-jsl-black">500K+</div>
              <div className="text-sm text-jsl-gray">Sq Ft Built</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-jsl-red/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Wrench className="w-6 h-6 text-jsl-red" />
              </div>
              <div className="font-bold text-2xl text-jsl-black">30+</div>
              <div className="text-sm text-jsl-gray">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-jsl-red/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Shield className="w-6 h-6 text-jsl-red" />
              </div>
              <div className="font-bold text-2xl text-jsl-black">100%</div>
              <div className="text-sm text-jsl-gray">Safety Focused</div>
            </div>
          </div>
        </Container>
      </section>

      {/* Services List */}
      <section className="py-24 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-jsl-black mb-6">
              Industrial Services
            </h2>
            <p className="text-jsl-gray text-lg mb-12">
              From ground-up construction to facility improvements, we handle the largest and most complex industrial projects.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 text-left">
              {[
                "Warehouse Construction",
                "Factory Buildings",
                "Storage Facilities",
                "Distribution Centers",
                "Manufacturing Plants",
                "Cold Storage Facilities",
                "Loading Dock Construction",
                "Industrial Renovations",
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
