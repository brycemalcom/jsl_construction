import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/blocks/ContactForm";
import { TrustBadges } from "@/components/blocks/TrustBadges";
import { SITE, CONTACT } from "@/content/siteContent";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with JSL Construction Services for a free estimate. Call us at (714) 341-9100 or fill out our contact form.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-jsl-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-contact" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-contact)" />
          </svg>
        </div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-jsl-red/20 rounded-full blur-[128px]" />
        
        <Container className="relative">
          <div className="max-w-3xl">
            <span className="text-jsl-red font-semibold uppercase tracking-wide text-sm">
              Contact Us
            </span>
            <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              {CONTACT.pageTitle}
            </h1>
            <p className="mt-6 text-xl text-gray-400 leading-relaxed">
              {CONTACT.pageDescription}
            </p>
          </div>
        </Container>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-white">
        <Container>
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <h2 className="text-2xl font-bold text-jsl-black mb-2">
                Request a Free Estimate
              </h2>
              <p className="text-jsl-gray mb-8">
                Fill out the form below and our team will get back to you within 24 hours.
              </p>
              <ContactForm />
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2">
              <div className="bg-jsl-gray-light rounded-2xl p-8 sticky top-28">
                <h3 className="text-xl font-bold text-jsl-black mb-6">
                  Head Office
                </h3>

                <div className="space-y-6">
                  {/* Phone */}
                  <a
                    href={`tel:${SITE.phone.replace(/[^0-9]/g, "")}`}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 bg-jsl-red/10 rounded-xl flex items-center justify-center group-hover:bg-jsl-red transition-colors">
                      <Phone className="w-5 h-5 text-jsl-red group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="text-sm text-jsl-gray">Phone</p>
                      <p className="font-semibold text-jsl-black group-hover:text-jsl-red transition-colors">
                        {SITE.phone}
                      </p>
                    </div>
                  </a>

                  {/* Fax */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-jsl-red/10 rounded-xl flex items-center justify-center">
                      <Phone className="w-5 h-5 text-jsl-red" />
                    </div>
                    <div>
                      <p className="text-sm text-jsl-gray">Fax</p>
                      <p className="font-semibold text-jsl-black">{SITE.fax}</p>
                    </div>
                  </div>

                  {/* Email */}
                  <a
                    href={`mailto:${SITE.email}`}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 bg-jsl-red/10 rounded-xl flex items-center justify-center group-hover:bg-jsl-red transition-colors">
                      <Mail className="w-5 h-5 text-jsl-red group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="text-sm text-jsl-gray">Email</p>
                      <p className="font-semibold text-jsl-black group-hover:text-jsl-red transition-colors">
                        {SITE.email}
                      </p>
                    </div>
                  </a>

                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-jsl-red/10 rounded-xl flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-jsl-red" />
                    </div>
                    <div>
                      <p className="text-sm text-jsl-gray">Address</p>
                      <p className="font-semibold text-jsl-black">
                        {SITE.addressLines.map((line, i) => (
                          <span key={i} className="block">
                            {line}
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-jsl-red/10 rounded-xl flex items-center justify-center">
                      <Clock className="w-5 h-5 text-jsl-red" />
                    </div>
                    <div>
                      <p className="text-sm text-jsl-gray">Office Hours</p>
                      <p className="font-semibold text-jsl-black">{SITE.hours}</p>
                    </div>
                  </div>
                </div>

                {/* License */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <p className="text-sm text-jsl-gray">{SITE.license}</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Trust Badges */}
      <TrustBadges />

      {/* Map placeholder */}
      <section className="h-96 bg-jsl-gray-light">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3314.0396547426673!2d-117.84848792357664!3d33.83816677323694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dcd73a8c6c0f71%3A0x3b9c3f6e6e6e6e6e!2s950%20N%20Tustin%20Ave%20%23122%2C%20Anaheim%2C%20CA%2092807!5e0!3m2!1sen!2sus!4v1703267200000!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="JSL Construction Office Location"
        />
      </section>
    </>
  );
}


