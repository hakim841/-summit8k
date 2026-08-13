import Navbar from "@/components/Navbar";
import MountainCard from "@/components/MountainCard";
import SummitChat from "@/components/SummitChat";
import { peaks } from "@/data/peaks";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      {/* HERO */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://gripped.com/wp-content/uploads/2023/06/RupalFace.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 pt-20 text-center">
          <p className="mb-6 text-sm font-medium uppercase tracking-[0.45em] text-white/60">
            Summit8K
          </p>

          <h1 className="text-6xl font-semibold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl lg:text-9xl">
            The world
            <br />
            <span className="text-white/75">above 8000m.</span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
            Explore the fourteen highest mountains on Earth.
            <br className="hidden sm:block" />
            Peaks, routes, history and the stories behind them.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#peaks"
              className="rounded-full bg-white px-8 py-4 text-sm font-semibold text-black transition duration-300 hover:scale-105"
            >
              Explore the 14 peaks →
            </a>

            <a
              href="#about"
              className="rounded-full border border-white/20 bg-white/10 px-8 py-4 text-sm font-medium text-white backdrop-blur-md transition duration-300 hover:bg-white/20"
            >
              About Summit8K
            </a>
          </div>
        </div>

        {/* SCROLL INDICATOR */}
        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center">
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">
            Scroll to explore
          </p>

          <div className="mx-auto mt-3 h-10 w-px bg-gradient-to-b from-white/50 to-transparent" />
        </div>
      </section>

      {/* 14 PEAKS */}
      <section
        id="peaks"
        className="bg-black px-6 py-32 sm:py-40"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-white/40">
            The fourteen
          </p>

          <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
              Fourteen mountains.
              <br />
              One world above 8,000m.
            </h2>

            <p className="max-w-md text-base leading-7 text-white/50">
              From Everest to Shishapangma, explore every eight-thousander
              on Earth.
            </p>
          </div>

          {/* MOUNTAIN CARDS */}
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {peaks.map((peak, index) => (
              <MountainCard
                key={peak.name}
                peak={peak}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="border-t border-white/10 bg-zinc-950 px-6 py-32"
      >
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-white/40">
            Summit8K
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
            Built for the highest mountains.
          </h2>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/50">
            A visual guide to the fourteen eight-thousanders of the world.
            Explore their geography, history, first ascents and climbing
            character.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-black px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Summit8K</p>

          <p>Built for the world above 8000m.</p>
        </div>
      </footer>

      {/* SUMMIT */}
      <SummitChat />
    </main>
  );
}