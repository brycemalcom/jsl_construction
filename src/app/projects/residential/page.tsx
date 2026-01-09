import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactCTA } from "@/components/blocks/ContactCTA";
import { PROJECTS, SERVICES } from "@/content/siteContent";
import { ArrowRight, Home } from "lucide-react";

export const metadata: Metadata = {
  title: "Residential Projects",
  description: "Explore JSL Construction's residential projects including kitchen remodels, bathroom renovations, room additions, ADUs, roofing, and more.",
};

export default function ResidentialProjectsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-jsl-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-residential" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-residential)" />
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
              <span className="text-white">Residential</span>
            </div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-jsl-red rounded-xl flex items-center justify-center">
                <Home className="w-7 h-7 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
                Residential Projects
              </h1>
            </div>
            <p className="mt-6 text-xl text-gray-400 leading-relaxed">
              {SERVICES.residential.description}
            </p>
          </div>
        </Container>
      </section>

      {/* Categories Grid */}
      <section className="py-24 bg-white">
        <Container>
          <SectionHeading
            title="Explore Our Categories"
            subtitle="Select a category to view our residential project gallery"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {PROJECTS.residentialCategories.map((category) => (
              <Link
                key={category.slug}
                href={`/projects/residential/${category.slug}`}
                className="group relative bg-jsl-gray-light rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500"
              >
                {/* Image or Placeholder */}
                <div className="aspect-[4/3] relative bg-gradient-to-br from-jsl-charcoal to-jsl-black">
                  {category.galleryImages.length > 0 ? (
                    <Image
                      src={category.coverImage}
                      alt={category.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Home className="w-16 h-16 text-white/20" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-lg font-bold text-white mb-2">
                    {category.name}
                  </h3>
                  <div className="flex items-center gap-2 text-jsl-red text-sm font-semibold opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <span>View Gallery</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}


