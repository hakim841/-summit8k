import { notFound } from "next/navigation";
import { peaks } from "@/data/peaks";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

function createSlug(name: string) {
  return name.toLowerCase().replaceAll(" ", "-");
}

export function generateStaticParams() {
  return peaks.map((peak) => ({
    slug: createSlug(peak.name),
  }));
}

export default async function PeakPage({ params }: PageProps) {
  const { slug } = await params;

  const currentIndex = peaks.findIndex(
    (peak) => createSlug(peak.name) === slug
  );

  if (currentIndex === -1) {
    notFound();
  }

  const peak = peaks[currentIndex];

  const previousPeak =
    currentIndex > 0 ? peaks[currentIndex - 1] : null;

  const nextPeak =
    currentIndex < peaks.length - 1
      ? peaks[currentIndex + 1]
      : null;

  return (
    <main className="min-h-screen bg-black text-white">
      {/* HERO */}
      <section className="relative flex min-h-[80vh] items-end overflow-hidden">
        <img
          src={peak.image}
          alt={`${peak.name} — ${peak.height}m`}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.4em] text-white/50">
            {peak.range} · 8000er
          </p>

          <h1 className="max-w-5xl text-6xl font-semibold tracking-tight sm:text-7xl md:text-8xl lg:text-9xl">
            {peak.name}
          </h1>

          <div className="mt-8 flex flex-wrap gap-8">
            <HeroStat
              label="Elevation"
              value={`${peak.height.toLocaleString()} m`}
            />

            <HeroStat
              label="Country"
              value={peak.country}
            />

            <HeroStat
              label="First ascent"
              value={peak.firstAscent}
            />
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="border-t border-white/10 px-6 py-28">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-white/40">
              Overview
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              The mountain.
            </h2>
          </div>

          <div>
            <p className="text-xl leading-9 text-white/65">
              {peak.description}
            </p>
          </div>
        </div>
      </section>

      {/* QUICK FACTS */}
      <section className="border-t border-white/10 bg-zinc-950 px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.35em] text-white/40">
            Quick facts
          </p>

          <div className="mt-12 grid border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
            <Fact
              label="Elevation"
              value={`${peak.height.toLocaleString()} m`}
            />

            <Fact
              label="Prominence"
              value={`${peak.prominence.toLocaleString()} m`}
            />

            <Fact
              label="Range"
              value={peak.range}
            />

            <Fact
              label="Location"
              value={peak.country}
            />

            <Fact
              label="Coordinates"
              value={peak.coordinates}
            />

            <Fact
              label="First ascent"
              value={peak.firstAscentDate}
            />

            <Fact
              label="First climbers"
              value={peak.firstAscentTeam}
            />

            <Fact
              label="Normal route"
              value={peak.normalRoute}
            />
          </div>
        </div>
      </section>

      {/* CLIMBING */}
      <section className="border-t border-white/10 px-6 py-28">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-white/40">
              Climbing
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              What makes it unique?
            </h2>
          </div>

          <div>
            <div className="border-t border-white/10 pt-6">
              <p className="text-xs uppercase tracking-[0.25em] text-white/40">
                Normal route
              </p>

              <p className="mt-3 text-lg text-white/75">
                {peak.normalRoute}
              </p>
            </div>

            <div className="mt-10 border-t border-white/10 pt-6">
              <p className="text-xs uppercase tracking-[0.25em] text-white/40">
                Character
              </p>

              <p className="mt-3 text-lg leading-8 text-white/60">
                {peak.character}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FIRST ASCENT */}
      <section className="border-t border-white/10 bg-zinc-950 px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.35em] text-white/40">
            First ascent
          </p>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_2fr]">
            <h2 className="text-5xl font-semibold tracking-tight">
              {peak.firstAscent}
            </h2>

            <div>
              <p className="text-xl text-white/70">
                {peak.firstAscentTeam}
              </p>

              <p className="mt-4 text-white/40">
                Summit reached on {peak.firstAscentDate}.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PREVIOUS / NEXT */}
      <section className="border-t border-white/10 bg-black px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.35em] text-white/40">
              Explore the 14
            </p>

            <p className="text-xs text-white/30">
              {String(currentIndex + 1).padStart(2, "0")} / 14
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {/* PREVIOUS */}
            {previousPeak ? (
              <a
                href={`/peaks/${createSlug(previousPeak.name)}`}
                className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 p-7 transition-all duration-500 hover:border-white/25 hover:bg-white/[0.04]"
              >
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/30">
                  ← Previous
                </p>

                <div className="mt-8">
                  <p className="text-sm text-white/40">
                    {previousPeak.height.toLocaleString()} m
                  </p>

                  <h3 className="mt-1 text-3xl font-semibold tracking-tight transition group-hover:text-white/70">
                    {previousPeak.name}
                  </h3>
                </div>
              </a>
            ) : (
              <div className="hidden md:block" />
            )}

            {/* NEXT */}
            {nextPeak ? (
              <a
                href={`/peaks/${createSlug(nextPeak.name)}`}
                className="group rounded-[1.5rem] border border-white/10 p-7 text-left transition-all duration-500 hover:border-white/25 hover:bg-white/[0.04] md:text-right"
              >
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/30">
                  Next →
                </p>

                <div className="mt-8">
                  <p className="text-sm text-white/40">
                    {nextPeak.height.toLocaleString()} m
                  </p>

                  <h3 className="mt-1 text-3xl font-semibold tracking-tight transition group-hover:text-white/70">
                    {nextPeak.name}
                  </h3>
                </div>
              </a>
            ) : (
              <div className="hidden md:block" />
            )}
          </div>

          {/* ALL PEAKS */}
          <div className="mt-10 text-center">
            <a
              href="/#peaks"
              className="inline-flex rounded-full border border-white/10 px-6 py-3 text-sm text-white/60 transition hover:bg-white hover:text-black"
            >
              ← Back to all 14 peaks
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

function HeroStat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-[0.25em] text-white/40">
        {label}
      </p>

      <p className="mt-2 text-2xl font-medium">
        {value}
      </p>
    </div>
  );
}

function Fact({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="border-b border-r border-white/10 p-6 sm:p-8">
      <p className="text-[10px] uppercase tracking-[0.25em] text-white/35">
        {label}
      </p>

      <p className="mt-3 text-sm leading-6 text-white/75">
        {value}
      </p>
    </div>
  );
}