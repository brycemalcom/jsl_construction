import { Container } from "@/components/ui/Container";
import { STATES_SERVED } from "@/content/siteContent";
import { MapPin } from "lucide-react";

export function StatesServed() {
  return (
    <section className="py-6 bg-jsl-red">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
          <div className="flex items-center gap-2 text-white font-bold uppercase tracking-wide">
            <MapPin className="w-5 h-5" />
            <span>Now Servicing</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {STATES_SERVED.map((state, index) => (
              <span
                key={state}
                className="text-white/90 font-medium text-sm md:text-base flex items-center gap-2"
              >
                {state}
                {index < STATES_SERVED.length - 1 && (
                  <span className="hidden md:inline text-white/40">•</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}


