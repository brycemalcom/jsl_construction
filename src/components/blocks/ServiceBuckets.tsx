"use client";

import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES } from "@/content/siteContent";
import { ArrowRight } from "lucide-react";

const serviceImages = {
  residential: "/projects/residential-hero.jpg",
  commercial: "/projects/commercial-hero.jpg",
  industrial: "/projects/industrial-hero.jpg",
};

export function ServiceBuckets() {
  const services = [
    { ...SERVICES.residential, image: serviceImages.residential },
    { ...SERVICES.commercial, image: serviceImages.commercial },
    { ...SERVICES.industrial, image: serviceImages.industrial },
  ];

  return (
    <section className="py-24 bg-white">
      <Container>
        <SectionHeading
          title="Our Services"
          subtitle="Complete construction solutions for every project type"
        />

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="group relative rounded-2xl overflow-hidden h-[420px]"
            >
              {/* Background Image */}
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <h3 className="text-2xl font-bold text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-6 line-clamp-3">
                  {service.description}
                </p>

                {/* Link indicator */}
                <div className="flex items-center gap-2 text-jsl-red font-semibold text-sm group-hover:gap-4 transition-all duration-300">
                  <span>Explore Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
