import { Container } from "@/components/ui/Container";
import { ABOUT } from "@/content/siteContent";

export function StressBlock() {
  return (
    <section className="py-24 bg-jsl-black relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="diagonal" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M-10,10 l20,-20 M0,40 l40,-40 M30,50 l20,-20" stroke="white" strokeWidth="2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#diagonal)" />
        </svg>
      </div>

      <Container className="relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Stress Block */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight">
              {ABOUT.stressBlock.title}
            </h2>
            <p className="mt-6 text-gray-400 text-lg leading-relaxed">
              {ABOUT.stressBlock.body}
            </p>
          </div>

          {/* Divider */}
          <div className="flex items-center justify-center gap-4 mb-16">
            <div className="h-px w-16 bg-jsl-red" />
            <div className="w-3 h-3 bg-jsl-red rotate-45" />
            <div className="h-px w-16 bg-jsl-red" />
          </div>

          {/* Mission Block */}
          <div>
            <span className="inline-block px-4 py-1 bg-jsl-red text-white text-sm font-bold uppercase tracking-wider rounded-full mb-6">
              Our Mission
            </span>
            <p className="text-gray-300 text-lg leading-relaxed">
              {ABOUT.missionBlock.body}
            </p>
          </div>
        </div>
      </Container>

      {/* Red accent */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-jsl-red" />
    </section>
  );
}


