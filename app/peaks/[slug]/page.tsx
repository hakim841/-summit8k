import { notFound } from "next/navigation";
import { peaks } from "@/data/peaks";

type PeakPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function PeakPage({
  params,
}: PeakPageProps) {
  const { slug } = await params;

  const peak = peaks.find(
    (item) =>
      item.name.toLowerCase().replaceAll(" ", "-") === slug
  );

  if (!peak) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black text-white">
      {/* HERO */}
      <section className="relative flex min-h-[75vh] items-end overflow-hidden">
        <img
          src={peak.image}
          alt={`${peak.name} — ${peak.height}m`}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16">
          <a
            href="/#peaks"
            className="mb-8 inline-flex rounded-full border border-white/20 bg-black/20 px-4 py-2 text-xs text-white/60 backdrop-blur-xl transition hover:bg-white hover:text-black"
          >
            ← Back to the 14 peaks
          </a>

          <p className="mb-3 text-xs font-medium uppercase tracking-[0.35em] text-white/50">
            {peak.country}
          </p>

          <h1 className="text-6xl font-semibold tracking-tight sm:text-7xl md:text-8xl">
            {peak.name}
          </h1>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full border border-white/15 bg-black/30 px-4 py-2 text-sm text-white/80 backdrop-blur-xl">
              {peak.height.toLocaleString()} m
            </span>

            <span className="rounded-full border border-white/15 bg-black/30 px-4 py-2 text-sm text-white/80 backdrop-blur-xl">
              8000er
            </span>
          </div>
        </div>
      </section>

      {/* INFORMATION */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr]">
            {/* DESCRIPTION */}
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.35em] text-white/35">
                About the mountain
              </p>

              <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
                {peak.name}
              </h2>

              <p className="mt-8 max-w-3xl text-lg leading-8 text-white/55">
                {peak.description}
              </p>
            </div>

            {/* FACTS */}
            <div className="rounded-3xl border border-white/10 bg-zinc-950 p-7">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-white/35">
                Mountain facts
              </p>

              <div className="mt-8 space-y-6">
                <Fact
                  label="Height"
                  value={`${peak.height.toLocaleString()} m`}
                />

                <Fact
                  label="Location"
                  value={peak.country}
                />

                <Fact
                  label="First ascent"
                  value={peak.firstAscent}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between text-sm text-white/35">
          <span>Summit8K</span>

          <a
            href="/#peaks"
            className="transition hover:text-white"
          >
            All peaks →
          </a>
        </div>
      </footer>
    </main>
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
    <div className="border-b border-white/10 pb-5 last:border-0 last:pb-0">
      <p className="text-[10px] uppercase tracking-[0.25em] text-white/30">
        {label}
      </p>

      <p className="mt-2 text-base text-white/75">
        {value}
      </p>
    </div>
  );
}