import { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactCTA } from "@/components/blocks/ContactCTA";
import { TESTIMONIALS, SITE } from "@/content/siteContent";
import { Youtube, ExternalLink, Star, Quote, Play, Camera } from "lucide-react";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "See what our satisfied customers say about JSL Construction Services. Read reviews and watch videos of our completed projects.",
};

// Sample reviews - these would ideally come from the Trustindex widget
const featuredReviews = [
  {
    name: "Victoria Nazarova",
    date: "January 2025",
    rating: 5,
    text: "Danny and his team completed the kitchen renovation on time and within budget, they made it more affordable than I expected",
    project: "Kitchen Renovation",
  },
  {
    name: "Ani Asatrian",
    date: "December 2024",
    rating: 5,
    text: "I worked with Daniel from JSL Construction on my bathroom remodel, and it was a great experience. Daniel was professional, communicative, and made sure everything went smoothly from start to finish.",
    project: "Bathroom Remodel",
  },
  {
    name: "Ashley C",
    date: "December 2024",
    rating: 5,
    text: "JSL did an amazing job in our backyard. They were so patient and thorough in ensuring that our vision was brought to life. From the 3D design, to the demolition, to installation, to the final look, we couldn't be more satisfied.",
    project: "Backyard Renovation",
  },
  {
    name: "Steven Vetter-Diaz",
    date: "December 2024",
    rating: 5,
    text: "Excellent service and friendly people. Updated my windows to make it more efficient to heat and cool at a great price! Thank you Joy!",
    project: "Window Replacement",
  },
  {
    name: "Mukesh Sehdev",
    date: "December 2024",
    rating: 5,
    text: "Couldn't be happier with the results when hiring for a recent bathroom renovation. Jay was very friendly and Vince would keep me updated throughout the process and finished on time.",
    project: "Bathroom Renovation",
  },
  {
    name: "Sushil Sehdev",
    date: "December 2024",
    rating: 5,
    text: "Company renovate my luxury home. The best service and price with honest workmanship",
    project: "Home Renovation",
  },
];

export default function TestimonialsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-jsl-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-testimonials" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-testimonials)" />
          </svg>
        </div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-jsl-red/20 rounded-full blur-[128px]" />
        
        <Container className="relative">
          <div className="max-w-3xl">
            <span className="text-jsl-red font-semibold uppercase tracking-wide text-sm">
              Testimonials
            </span>
            <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              What Our <span className="text-jsl-red">Clients</span> Say
            </h1>
            <p className="mt-6 text-xl text-gray-400 leading-relaxed">
              Don&apos;t just take our word for it. Hear from the homeowners and businesses 
              who have trusted JSL Construction with their projects.
            </p>
            
            {/* Rating Summary */}
            <div className="mt-8 flex items-center gap-4">
              <div className="flex gap-1">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                ))}
                <Star className="w-6 h-6 fill-yellow-400/50 text-yellow-400" />
              </div>
              <div className="text-white">
                <span className="inline-block px-3 py-1 bg-green-600 text-white text-sm font-bold rounded-lg mr-2">GOOD</span>
                <span className="text-gray-400">Based on 20+ Google Reviews</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Google Reviews Section */}
      <section className="py-24 bg-white">
        <Container>
          <SectionHeading
            title="Verified Google Reviews"
            subtitle="Real feedback from real customers, verified by Google"
          />

          {/* Trustindex Widget Container - Replace with actual embed when available */}
          {TESTIMONIALS.googleEmbed.embedHtml ? (
            <div
              className="max-w-5xl mx-auto"
              dangerouslySetInnerHTML={{ __html: TESTIMONIALS.googleEmbed.embedHtml }}
            />
          ) : (
            <>
              {/* Featured Reviews Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {featuredReviews.map((review, index) => (
                  <div
                    key={index}
                    className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow relative"
                  >
                    {/* Quote Icon */}
                    <Quote className="absolute top-4 right-4 w-8 h-8 text-jsl-red/10" />
                    
                    {/* Rating */}
                    <div className="flex gap-0.5 mb-4">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>

                    {/* Review Text */}
                    <p className="text-jsl-charcoal leading-relaxed mb-4 line-clamp-4">
                      &quot;{review.text}&quot;
                    </p>

                    {/* Reviewer Info */}
                    <div className="pt-4 border-t border-gray-100">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-jsl-black">{review.name}</p>
                          <p className="text-sm text-jsl-gray">{review.date}</p>
                        </div>
                        <span className="text-xs bg-jsl-gray-light text-jsl-gray px-2 py-1 rounded-full">
                          {review.project}
                        </span>
                      </div>
                    </div>

                    {/* Google Verified Badge */}
                    <div className="mt-4 flex items-center gap-2 text-xs text-jsl-gray">
                      <svg className="w-4 h-4" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                      <span>Verified by Google</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* View All on Google CTA */}
              <div className="text-center mt-12">
                <a
                  href="https://www.google.com/search?hl=en-US&gl=us&q=JSL+Construction&ludocid=900019376610429473&lsig=AB86z5Xw02Cmv-P2icZhGDHxZQx6#lrd=0x80dcaf5c8d949e0d:0xc7d82dac1d54a21,1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white border-2 border-jsl-charcoal text-jsl-charcoal px-6 py-3 rounded-xl font-semibold hover:bg-jsl-charcoal hover:text-white transition-colors"
                >
                  View All Reviews on Google
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </>
          )}
        </Container>
      </section>

      {/* Featured Video Section */}
      <section className="py-24 bg-jsl-gray-light">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Video Embed */}
            <div className="relative aspect-video bg-jsl-black rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/PWsMlwWKbJ8?rel=0"
                title="JSL Construction Project Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Video Content */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center">
                  <Youtube className="w-6 h-6 text-white" />
                </div>
                <span className="text-jsl-red font-semibold uppercase tracking-wider text-sm">
                  Video Testimonials
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-jsl-black mb-4">
                See Our Work <span className="text-jsl-red">In Action</span>
              </h2>
              <p className="text-jsl-gray text-lg leading-relaxed mb-6">
                Watch project walkthroughs, before-and-after transformations, and hear directly 
                from our satisfied customers about their experience working with JSL Construction.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-jsl-red/10 rounded-lg flex items-center justify-center">
                    <Play className="w-4 h-4 text-jsl-red" />
                  </div>
                  <span className="text-jsl-charcoal">Project Walkthroughs & Tours</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-jsl-red/10 rounded-lg flex items-center justify-center">
                    <Camera className="w-4 h-4 text-jsl-red" />
                  </div>
                  <span className="text-jsl-charcoal">Before & After Transformations</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-jsl-red/10 rounded-lg flex items-center justify-center">
                    <Quote className="w-4 h-4 text-jsl-red" />
                  </div>
                  <span className="text-jsl-charcoal">Customer Testimonials</span>
                </div>
              </div>

              <a
                href={SITE.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-700 transition-colors"
              >
                <Youtube className="w-5 h-5" />
                Subscribe to Our Channel
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Additional Showcase Gallery */}
      <section className="py-24 bg-white">
        <Container>
          <SectionHeading
            title="Additional Showcase"
            subtitle="A glimpse of the quality and craftsmanship we bring to every project"
          />

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "/testimonials/gallery/1.jpg",
              "/testimonials/gallery/2.jpg",
              "/testimonials/gallery/3.jpg",
              "/testimonials/gallery/4.jpg",
              "/testimonials/gallery/5.jpg",
              "/testimonials/gallery/6.jpg",
              "/testimonials/gallery/7.jpg",
              "/testimonials/gallery/8.jpg",
            ].map((image, index) => (
              <div
                key={index}
                className={`relative overflow-hidden rounded-xl group cursor-pointer ${
                  index === 0 || index === 3 ? "row-span-2" : ""
                }`}
              >
                <Image
                  src={image}
                  alt={`JSL Construction Showcase ${index + 1}`}
                  width={400}
                  height={index === 0 || index === 3 ? 500 : 250}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
                      <Camera className="w-5 h-5 text-jsl-charcoal" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View All Projects CTA */}
          <div className="text-center mt-12">
            <a
              href="/projects"
              className="inline-flex items-center gap-2 bg-jsl-red text-white px-8 py-4 rounded-xl font-semibold hover:bg-jsl-red-dark transition-colors"
            >
              Explore All Projects
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
