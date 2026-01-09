"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HERO } from "@/content/siteContent";
import { ChevronDown } from "lucide-react";

export function Hero() {
  // Animation is handled by CSS - no need for state
  const isVisible = true;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-jsl-black">
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-jsl-black via-jsl-charcoal to-jsl-black" />
        
        {/* Geometric pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Red accent glow */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-jsl-red/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-jsl-red/10 rounded-full blur-[100px]" />
      </div>

      {/* Content */}
      <Container className="relative z-10 text-center">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
            <span className="w-2 h-2 bg-jsl-red rounded-full animate-pulse" />
            <span className="text-sm text-gray-300 font-medium">
              Trusted Since 1994 • Minority Owned Business
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight max-w-5xl mx-auto leading-[1.1]">
            <span className="text-jsl-red">LEADERS</span> IN RESIDENTIAL,{" "}
            <br className="hidden sm:block" />
            COMMERCIAL &{" "}
            <span className="text-jsl-red">INDUSTRIAL</span>{" "}
            <br className="hidden sm:block" />
            CONSTRUCTION
          </h1>

          {/* Subheadline */}
          <p className="mt-6 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            {HERO.subheadline}
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href={HERO.ctaPrimary.href} size="lg">
              {HERO.ctaPrimary.text}
            </Button>
            <Button href={HERO.ctaSecondary.href} variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-jsl-black">
              {HERO.ctaSecondary.text}
            </Button>
          </div>

          {/* Stats preview */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
            {[
              { value: "32+", label: "Years Experience" },
              { value: "1,000+", label: "Projects Completed" },
              { value: "6", label: "States Licensed" },
              { value: "100%", label: "Satisfaction Goal" },
            ].map((stat, index) => (
              <div
                key={stat.label}
                className={`transition-all duration-700 delay-${(index + 1) * 100} ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                }`}
              >
                <div className="text-3xl md:text-4xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Container>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-white/50" />
      </div>
    </section>
  );
}


