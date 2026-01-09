import { Container } from "@/components/ui/Container";
import { TESTIMONIALS } from "@/content/siteContent";
import { Star, ExternalLink } from "lucide-react";

export function TestimonialEmbed() {
  return (
    <section className="py-24 bg-white">
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-jsl-black">
            Google Reviews
          </h2>
          <p className="mt-4 text-lg text-jsl-gray">
            See what our customers say about us
          </p>
        </div>

        {/* Google Reviews Embed Container */}
        {TESTIMONIALS.googleEmbed.embedHtml ? (
          <div
            className="max-w-4xl mx-auto"
            dangerouslySetInnerHTML={{ __html: TESTIMONIALS.googleEmbed.embedHtml }}
          />
        ) : (
          <div className="max-w-4xl mx-auto">
            {/* Placeholder for Google Reviews embed */}
            <div className="bg-jsl-gray-light rounded-2xl p-12 text-center">
              <div className="flex justify-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-8 h-8 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-2xl font-bold text-jsl-black mb-2">5.0 Star Rating</p>
              <p className="text-jsl-gray mb-6">Based on Google Reviews</p>
              <a
                href="https://www.google.com/search?q=jsl+construction+services+anaheim+reviews"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-jsl-red font-semibold hover:underline"
              >
                View on Google
                <ExternalLink className="w-4 h-4" />
              </a>
              <p className="mt-8 text-sm text-jsl-gray">
                To display embedded reviews, paste your Trustindex or Google Reviews widget code into siteContent.ts
              </p>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}


