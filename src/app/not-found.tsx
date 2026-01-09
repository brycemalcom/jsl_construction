import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-jsl-gray-light">
      <Container>
        <div className="text-center">
          <div className="text-8xl md:text-9xl font-black text-jsl-red mb-4">404</div>
          <h1 className="text-3xl md:text-4xl font-bold text-jsl-black mb-4">
            Page Not Found
          </h1>
          <p className="text-jsl-gray text-lg max-w-md mx-auto mb-8">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/">
              <Home className="w-5 h-5 mr-2" />
              Go Home
            </Button>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-jsl-charcoal font-semibold hover:text-jsl-red transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Contact Us
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}


