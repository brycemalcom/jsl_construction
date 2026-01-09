import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { GalleryGrid } from "@/components/blocks/GalleryGrid";
import { ContactCTA } from "@/components/blocks/ContactCTA";
import { PROJECTS } from "@/content/siteContent";
import { Home, ArrowLeft } from "lucide-react";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate static params for all residential categories
export async function generateStaticParams() {
  return PROJECTS.residentialCategories.map((category) => ({
    slug: category.slug,
  }));
}

// Generate metadata for each category
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = PROJECTS.residentialCategories.find((c) => c.slug === slug);
  
  if (!category) {
    return {
      title: "Not Found",
    };
  }

  return {
    title: `${category.name} Projects`,
    description: `View JSL Construction's ${category.name.toLowerCase()} project gallery. Quality residential construction serving 6 states.`,
  };
}

export default async function ResidentialCategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = PROJECTS.residentialCategories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-jsl-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-category" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-category)" />
          </svg>
        </div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-jsl-red/20 rounded-full blur-[128px]" />
        
        <Container className="relative">
          <div className="max-w-3xl">
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
              <Link href="/projects" className="hover:text-white transition-colors">
                Projects
              </Link>
              <span>/</span>
              <Link href="/projects/residential" className="hover:text-white transition-colors">
                Residential
              </Link>
              <span>/</span>
              <span className="text-white">{category.name}</span>
            </div>

            {/* Back link */}
            <Link
              href="/projects/residential"
              className="inline-flex items-center gap-2 text-jsl-red hover:text-jsl-red-light transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Residential</span>
            </Link>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-jsl-red rounded-xl flex items-center justify-center">
                <Home className="w-7 h-7 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
                {category.name}
              </h1>
            </div>
            <p className="mt-6 text-xl text-gray-400 leading-relaxed">
              Browse our {category.name.toLowerCase()} project gallery showcasing our quality craftsmanship and attention to detail.
            </p>
          </div>
        </Container>
      </section>

      {/* Gallery */}
      <section className="py-24 bg-white">
        <GalleryGrid images={category.galleryImages} />
      </section>

      {/* Other Categories */}
      <section className="py-16 bg-jsl-gray-light">
        <Container>
          <h3 className="text-xl font-bold text-jsl-black mb-6 text-center">
            Explore Other Categories
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {PROJECTS.residentialCategories
              .filter((c) => c.slug !== slug)
              .slice(0, 6)
              .map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/projects/residential/${cat.slug}`}
                  className="px-4 py-2 bg-white rounded-full text-sm font-medium text-jsl-charcoal hover:bg-jsl-red hover:text-white transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}


