import type { Peak } from "@/data/peaks";

type MountainCardProps = {
  peak: Peak;
  index: number;
};

export default function MountainCard({
  peak,
  index,
}: MountainCardProps) {
  const slug = peak.name
    .toLowerCase()
    .replaceAll(" ", "-");

  return (
    <article className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-950 transition-all duration-700 hover:-translate-y-2 hover:border-white/20">
      {/* IMAGE */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={peak.image}
          alt={`${peak.name} — ${peak.height}m`}
          className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
        />

        {/* Cinematic overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

        {/* Number */}
        <div className="absolute left-6 top-5">
          <span className="text-6xl font-semibold tracking-tighter text-white/20 transition-colors duration-500 group-hover:text-white/40">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Height */}
        <div className="absolute right-5 top-5 rounded-full border border-white/20 bg-black/40 px-4 py-2 backdrop-blur-xl">
          <span className="text-sm font-medium text-white">
            {peak.height.toLocaleString()} m
          </span>
        </div>

        {/* Name */}
        <div className="absolute bottom-0 left-0 right-0 p-7">
          <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.3em] text-white/50">
            {peak.country}
          </p>

          <h3 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {peak.name}
          </h3>
        </div>
      </div>

      {/* INFO */}
      <div className="flex items-center justify-between border-t border-white/10 px-6 py-5">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/35">
            First ascent
          </p>

          <p className="mt-1 text-sm text-white/70">
            {peak.firstAscent}
          </p>
        </div>

        <a
          href={`/peaks/${slug}`}
          className="rounded-full border border-white/10 px-5 py-2.5 text-xs font-medium text-white/70 transition-all duration-300 hover:bg-white hover:text-black"
        >
          Explore →
        </a>
      </div>
    </article>
  );
}