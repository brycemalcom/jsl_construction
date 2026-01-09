import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { GalleryGrid } from "@/components/blocks/GalleryGrid";
import { ContactCTA } from "@/components/blocks/ContactCTA";
import { PROJECTS } from "@/content/siteContent";
import { ArrowLeft, Building2, Images } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.commercialClients.map((client) => ({
    slug: client.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const client = PROJECTS.commercialClients.find((c) => c.slug === slug);
  
  if (!client) {
    return {
      title: "Client Not Found",
    };
  }

  return {
    title: `${client.name} Projects`,
    description: `View our commercial construction projects completed for ${client.name}. Quality craftsmanship by JSL Construction Services.`,
  };
}

export default async function CommercialClientGalleryPage({ params }: PageProps) {
  const { slug } = await params;
  const client = PROJECTS.commercialClients.find((c) => c.slug === slug);

  if (!client) {
    notFound();
  }

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-jsl-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-client" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-client)" />
          </svg>
        </div>
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-jsl-red/20 rounded-full blur-[100px]" />

        <Container className="relative">
          {/* Breadcrumb */}
          <Link 
            href="/projects/commercial"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Commercial Projects</span>
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-center gap-8">
            {/* Client Logo */}
            <div className="flex-shrink-0 bg-white rounded-2xl p-8 w-48 h-32 flex items-center justify-center">
              <Image
                src={client.logoSrc}
                alt={client.name}
                width={160}
                height={80}
                className="max-h-16 w-auto object-contain"
              />
            </div>

            {/* Client Info */}
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Building2 className="w-5 h-5 text-jsl-red" />
                <span className="text-jsl-red font-medium">Commercial Client</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
                {client.name}
              </h1>
              <div className="flex items-center gap-2 mt-4 text-gray-400">
                <Images className="w-5 h-5" />
                <span>{client.galleryImages.length} Project Photos</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Gallery */}
      <GalleryGrid 
        images={client.galleryImages} 
        title={`${client.name} Project Gallery`}
      />

      <ContactCTA />
    </>
  );
}

