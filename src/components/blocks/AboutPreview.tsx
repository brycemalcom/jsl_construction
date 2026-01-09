import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ABOUT } from "@/content/siteContent";
import { Award, Shield, Users } from "lucide-react";

const highlightBullets = [
  { icon: Award, text: "Federal Certified Minority Contractor" },
  { icon: Shield, text: "Full Commercial General Liability Insurance" },
  { icon: Users, text: "Family-owned business focused on relationships" },
];

export function AboutPreview() {
  return (
    <section className="py-24 bg-jsl-gray-light">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div>
            <span className="text-jsl-red font-semibold uppercase tracking-wide text-sm">
              About JSL Construction
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-jsl-black tracking-tight leading-tight">
              Building Excellence{" "}
              <span className="text-jsl-red">Since 1994</span>
            </h2>
            
            <p className="mt-6 text-jsl-gray text-lg leading-relaxed">
              {ABOUT.introParagraphs[0]}
            </p>

            {/* Highlight bullets */}
            <div className="mt-8 space-y-4">
              {highlightBullets.map((item) => (
                <div key={item.text} className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-jsl-red/10 rounded-lg flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-jsl-red" />
                  </div>
                  <span className="text-jsl-charcoal font-medium">{item.text}</span>
                </div>
              ))}
            </div>

            <Button href="/about" className="mt-10">
              Learn More About Us
            </Button>
          </div>

          {/* Right: Stats/Visual */}
          <div className="relative">
            {/* Main card */}
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center p-6 bg-jsl-gray-light rounded-xl">
                  <div className="text-4xl md:text-5xl font-black text-jsl-red">32+</div>
                  <div className="mt-2 text-sm text-jsl-gray font-medium">Years of Experience</div>
                </div>
                <div className="text-center p-6 bg-jsl-gray-light rounded-xl">
                  <div className="text-4xl md:text-5xl font-black text-jsl-red">1,000+</div>
                  <div className="mt-2 text-sm text-jsl-gray font-medium">Projects Completed</div>
                </div>
                <div className="text-center p-6 bg-jsl-gray-light rounded-xl">
                  <div className="text-4xl md:text-5xl font-black text-jsl-red">6</div>
                  <div className="mt-2 text-sm text-jsl-gray font-medium">States Licensed</div>
                </div>
                <div className="text-center p-6 bg-jsl-gray-light rounded-xl">
                  <div className="text-4xl md:text-5xl font-black text-jsl-red">✓</div>
                  <div className="mt-2 text-sm text-jsl-gray font-medium">NMSDC Certified</div>
                </div>
              </div>

              {/* Certifications */}
              <div className="mt-8 pt-8 border-t border-gray-100">
                <p className="text-sm text-jsl-gray text-center">
                  Nationally certified contractor with Home Depot, Andersen Window Company, and more
                </p>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-jsl-red/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-jsl-red/5 rounded-full blur-2xl" />
          </div>
        </div>
      </Container>
    </section>
  );
}


