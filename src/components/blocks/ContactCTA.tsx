import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/content/siteContent";
import { Phone, ArrowRight } from "lucide-react";

export function ContactCTA() {
  return (
    <section className="py-20 bg-jsl-red relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2" />
      </div>

      <Container className="relative">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Ready to Start Your Project?
            </h2>
            <p className="mt-3 text-white/80 text-lg max-w-xl">
              Get a free estimate from our team of experts. We&apos;re here to bring your vision to life.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a
              href={`tel:${SITE.phone.replace(/[^0-9]/g, "")}`}
              className="inline-flex items-center gap-3 px-6 py-4 bg-white text-jsl-red rounded-xl font-bold hover:bg-gray-100 transition-colors shadow-lg"
            >
              <Phone className="w-5 h-5" />
              {SITE.phone}
            </a>
            <Button
              href="/contact"
              variant="secondary"
              size="lg"
              className="bg-jsl-black hover:bg-jsl-charcoal"
            >
              Schedule Estimate
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}


