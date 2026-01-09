"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ArrowRight } from "lucide-react";

interface ClientWithGallery {
  name: string;
  slug: string;
  logoSrc: string;
  hasGallery: boolean;
  galleryImages: string[];
}

interface PartnerWithoutGallery {
  name: string;
  logoSrc: string;
}

interface LogoGridProps {
  title: string;
  subtitle?: string;
  clients: ClientWithGallery[];
  partners?: PartnerWithoutGallery[];
  basePath?: string; // e.g., "/projects/commercial"
}

export function LogoGrid({ title, subtitle, clients, partners, basePath = "/projects/commercial" }: LogoGridProps) {
  const hasClients = clients && clients.length > 0;
  const hasPartners = partners && partners.length > 0;

  if (!hasClients && !hasPartners) {
    return (
      <section className="py-24 bg-jsl-gray-light">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-jsl-black">{title}</h2>
            {subtitle && (
              <p className="mt-4 text-lg text-jsl-gray">{subtitle}</p>
            )}
            <div className="mt-12 p-12 border-2 border-dashed border-gray-300 rounded-2xl">
              <p className="text-jsl-gray">Client projects coming soon</p>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-24 bg-jsl-gray-light">
      <Container>
        {/* Clients with Galleries */}
        {hasClients && (
          <>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-jsl-black">{title}</h2>
              {subtitle && (
                <p className="mt-4 text-lg text-jsl-gray">{subtitle}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {clients.map((client) => (
                <Link
                  key={client.name}
                  href={`${basePath}/${client.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Logo Section */}
                  <div className="p-10 h-52 flex items-center justify-center border-b border-gray-100 bg-gray-50">
                    <Image
                      src={client.logoSrc}
                      alt={client.name}
                      width={220}
                      height={120}
                      className="max-h-28 w-auto object-contain"
                    />
                  </div>
                  
                  {/* Info Section */}
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-lg text-jsl-black group-hover:text-jsl-red transition-colors">
                          {client.name}
                        </h3>
                        <p className="text-sm text-jsl-gray mt-1">
                          {client.galleryImages.length} Project Photos
                        </p>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-jsl-gray-light group-hover:bg-jsl-red flex items-center justify-center transition-colors">
                        <ArrowRight className="w-5 h-5 text-jsl-gray group-hover:text-white transition-colors" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}

        {/* Partners Section (logos only) */}
        <div className="mt-20 pt-12 border-t border-gray-200">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-jsl-black">
              Also Proudly Partnered With
            </h3>
            <p className="mt-2 text-jsl-gray">
              Trusted relationships with industry leaders
            </p>
          </div>
          {partners && partners.length > 0 ? (
            <div className="flex flex-wrap justify-center items-center gap-8">
              {partners.map((partner) => (
                <div
                  key={partner.name}
                  className="bg-white rounded-2xl p-8 h-36 w-56 flex items-center justify-center shadow-sm hover:shadow-lg transition-shadow"
                >
                  <Image
                    src={partner.logoSrc}
                    alt={partner.name}
                    width={180}
                    height={90}
                    className="max-h-20 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-jsl-gray">No partners to display</p>
          )}
        </div>
      </Container>
    </section>
  );
}
