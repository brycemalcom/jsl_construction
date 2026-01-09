import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactCTA } from "@/components/blocks/ContactCTA";
import { SERVICES } from "@/content/siteContent";
import { Home, Building2, Factory, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Projects",
  description: "Explore JSL Construction's residential, commercial, and industrial projects. View our portfolio of completed work across 6 states.",
};

const projectTypes = [
  {
    ...SERVICES.residential,
    icon: Home,
    image: "/projects/residential-hero.jpg",
  },
  {
    ...SERVICES.commercial,
    icon: Building2,
    image: "/projects/commercial-hero.jpg",
  },
  {
    ...SERVICES.industrial,
    icon: Factory,
    image: "/projects/industrial-hero.jpg",
  },
];

export default function ProjectsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-jsl-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-projects" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-projects)" />
          </svg>
        </div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-jsl-red/20 rounded-full blur-[128px]" />
        
        <Container className="relative">
          <div className="max-w-3xl">
            <span className="text-jsl-red font-semibold uppercase tracking-wide text-sm">
              Our Work
            </span>
            <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Our <span className="text-jsl-red">Projects</span>
            </h1>
            <p className="mt-6 text-xl text-gray-400 leading-relaxed">
              From residential renovations to large-scale industrial builds, explore our portfolio of completed projects across six states.
            </p>
          </div>
        </Container>
      </section>

      {/* Project Types */}
      <section className="py-24 bg-white">
        <Container>
          <SectionHeading
            title="Explore by Category"
            subtitle="Select a project type to view our work"
          />

          <div className="grid md:grid-cols-3 gap-8">
            {projectTypes.map((project) => (
              <Link
                key={project.title}
                href={project.href}
                className="group relative bg-jsl-gray-light rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500"
              >
                {/* Hero Image Background */}
                <div className="h-80 relative">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent group-hover:from-black/90 transition-colors" />
                  
                  {/* Content overlay */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-jsl-red rounded-lg flex items-center justify-center">
                        <project.icon className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-white">{project.title}</h3>
                    </div>
                    <p className="text-gray-300 text-sm line-clamp-2 mb-4">
                      {project.description}
                    </p>
                    <div className="flex items-center gap-2 text-jsl-red font-semibold text-sm group-hover:gap-4 transition-all">
                      <span>View Projects</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section className="py-16 bg-jsl-gray-light">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-black text-jsl-red">1,000+</div>
              <div className="mt-2 text-sm text-jsl-gray font-medium uppercase tracking-wide">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black text-jsl-red">6</div>
              <div className="mt-2 text-sm text-jsl-gray font-medium uppercase tracking-wide">States Served</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black text-jsl-red">32+</div>
              <div className="mt-2 text-sm text-jsl-gray font-medium uppercase tracking-wide">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black text-jsl-red">100%</div>
              <div className="mt-2 text-sm text-jsl-gray font-medium uppercase tracking-wide">Satisfaction Goal</div>
            </div>
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}


