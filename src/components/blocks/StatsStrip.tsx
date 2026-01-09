import { Container } from "@/components/ui/Container";
import { STATS } from "@/content/siteContent";

export function StatsStrip() {
  return (
    <section className="py-16 bg-white border-y border-gray-100">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="text-center group"
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-black text-jsl-black group-hover:text-jsl-red transition-colors duration-300">
                {stat.value}
              </div>
              <div className="mt-2 text-sm md:text-base text-jsl-gray font-medium uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}


