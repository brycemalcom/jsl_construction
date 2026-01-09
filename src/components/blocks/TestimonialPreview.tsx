import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { TESTIMONIALS } from "@/content/siteContent";
import { Star, Youtube, ExternalLink } from "lucide-react";

// Placeholder testimonials - replace with real data
const testimonials = [
  {
    name: "Sarah M.",
    location: "Anaheim, CA",
    rating: 5,
    text: "JSL Construction exceeded all our expectations. Our kitchen remodel was completed on time and the attention to detail was impeccable.",
  },
  {
    name: "Robert T.",
    location: "Orange County, CA",
    rating: 5,
    text: "Professional from start to finish. Jason and his team truly care about their customers. Highly recommend for any construction project.",
  },
  {
    name: "Maria L.",
    location: "Phoenix, AZ",
    rating: 5,
    text: "We've used JSL for multiple projects over the years. Consistent quality and amazing customer service every single time.",
  },
];

export function TestimonialPreview() {
  return (
    <section className="py-24 bg-jsl-gray-light">
      <Container>
        <SectionHeading
          title="What Our Clients Say"
          subtitle="Don't just take our word for it. See what our satisfied customers have to say."
        />

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-jsl-gray leading-relaxed mb-6">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-jsl-red/10 rounded-full flex items-center justify-center">
                  <span className="text-jsl-red font-bold">{testimonial.name[0]}</span>
                </div>
                <div>
                  <div className="font-semibold text-jsl-black">{testimonial.name}</div>
                  <div className="text-sm text-jsl-gray">{testimonial.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href="/testimonials">
            View All Testimonials
          </Button>
          <a
            href={TESTIMONIALS.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 text-jsl-charcoal font-semibold hover:text-jsl-red transition-colors"
          >
            <Youtube className="w-5 h-5" />
            Watch on YouTube
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </Container>
    </section>
  );
}


