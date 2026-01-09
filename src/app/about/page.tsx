import { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatsStrip } from "@/components/blocks/StatsStrip";
import { ContactCTA } from "@/components/blocks/ContactCTA";
import { ABOUT } from "@/content/siteContent";
import { CheckCircle2, Award, Shield, Users, Heart, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about JSL Construction Services - a family-owned, minority-certified general contractor serving communities for over 32 years across 6 states.",
};

const iconMap: Record<string, React.ElementType> = {
  "Federal Certified": Award,
  "serving": Users,
  "licensed": Shield,
  "insurance": Shield,
  "compensation": Shield,
  "family": Heart,
  "certified": Star,
  "supports": Heart,
  "red-carpet": Star,
  "employees": Users,
};

function getIcon(text: string): React.ElementType {
  for (const [key, Icon] of Object.entries(iconMap)) {
    if (text.toLowerCase().includes(key.toLowerCase())) {
      return Icon;
    }
  }
  return CheckCircle2;
}

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-jsl-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-about" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-about)" />
          </svg>
        </div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-jsl-red/20 rounded-full blur-[128px]" />
        
        <Container className="relative">
          <div className="max-w-3xl">
            <span className="text-jsl-red font-semibold uppercase tracking-wide text-sm">
              About Us
            </span>
            <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Building Excellence <span className="text-jsl-red">Since 1994</span>
            </h1>
            <p className="mt-6 text-xl text-gray-400 leading-relaxed">
              A family-owned, minority-certified general contractor delivering impeccable results across six states.
            </p>
          </div>
        </Container>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <SectionHeading
                title="Our Story"
                subtitle=""
                centered={false}
              />
              <div className="space-y-6 text-jsl-gray text-lg leading-relaxed">
                {ABOUT.introParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="bg-jsl-gray-light rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-jsl-black mb-6">
                Why Choose JSL?
              </h3>
              <ul className="space-y-4">
                {ABOUT.bullets.map((bullet, index) => {
                  const Icon = getIcon(bullet);
                  return (
                    <li key={index} className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-jsl-red/10 rounded-lg flex items-center justify-center mt-0.5">
                        <Icon className="w-4 h-4 text-jsl-red" />
                      </div>
                      <span className="text-jsl-charcoal">{bullet}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Stress Block */}
      <section className="py-24 bg-jsl-gray-light">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-jsl-black leading-tight">
              {ABOUT.stressBlock.title}
            </h2>
            <p className="mt-6 text-jsl-gray text-lg leading-relaxed">
              {ABOUT.stressBlock.body}
            </p>
          </div>
        </Container>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-jsl-red text-white">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-4 py-1 bg-white/20 text-white text-sm font-bold uppercase tracking-wider rounded-full mb-6">
              Our Mission
            </span>
            <p className="text-xl md:text-2xl leading-relaxed text-white/90">
              {ABOUT.missionBlock.body}
            </p>
          </div>
        </Container>
      </section>

      {/* Stats */}
      <StatsStrip />

      {/* Certifications Section */}
      <section className="py-24 bg-white">
        <Container>
          <SectionHeading
            title="Certifications & Credentials"
            subtitle="Nationally certified and trusted by industry leaders"
          />
          
          {/* NMSDC Certificate Feature */}
          <div className="mb-16">
            <div className="bg-gradient-to-br from-jsl-gray-light to-white rounded-3xl p-8 md:p-12 border border-gray-100">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-jsl-red rounded-xl flex items-center justify-center">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-jsl-red font-semibold uppercase tracking-wider text-sm">
                      Nationally Certified
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-jsl-black mb-4">
                    NMSDC Certified Minority Business Enterprise
                  </h3>
                  <p className="text-jsl-gray text-lg leading-relaxed mb-6">
                    JSL Construction is nationally certified by the Southern California Minority Supplier Development Council (NMSDC), 
                    recognizing our commitment to excellence and diversity in the construction industry.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a
                      href="/JSL-SOQs-2025.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-jsl-red text-white px-6 py-3 rounded-xl font-semibold hover:bg-jsl-red-dark transition-colors"
                    >
                      <Award className="w-5 h-5" />
                      View Statement of Qualifications
                    </a>
                    <a
                      href="http://nmsdc.org"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-jsl-charcoal text-white px-6 py-3 rounded-xl font-semibold hover:bg-jsl-black transition-colors"
                    >
                      Learn About NMSDC
                    </a>
                  </div>
                </div>
                <div className="flex justify-center">
                  <div className="relative">
                    <div className="absolute -inset-4 bg-jsl-red/10 rounded-2xl blur-xl" />
                    <Image
                      src="/certificates/NMSDC_JSL-Certificate-768x526.png"
                      alt="NMSDC Minority Business Enterprise Certificate - JSL Construction"
                      width={500}
                      height={342}
                      className="relative rounded-xl shadow-2xl border-4 border-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Other Certifications Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "Federal Certified Minority Contractor", icon: Award },
              { name: "Home Depot Certified Installer", icon: Shield },
              { name: "Andersen Windows Certified", icon: Star },
              { name: "Sierra Pacific Windows Certified", icon: Star },
            ].map((cert) => (
              <div
                key={cert.name}
                className="bg-jsl-gray-light rounded-xl p-6 text-center hover:shadow-lg transition-shadow group"
              >
                <div className="w-14 h-14 bg-white rounded-xl mx-auto mb-4 flex items-center justify-center shadow group-hover:shadow-md transition-shadow">
                  <cert.icon className="w-7 h-7 text-jsl-red" />
                </div>
                <p className="text-sm font-medium text-jsl-charcoal">{cert.name}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}


