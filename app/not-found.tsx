export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black px-6 text-white">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-white/30">
          Summit8K
        </p>

        <h1 className="mt-6 text-7xl font-semibold tracking-tight sm:text-9xl">
          404
        </h1>

        <p className="mx-auto mt-6 max-w-md text-white/50">
          This route doesn't exist. The mountain you're looking for
          may be somewhere else.
        </p>

        <a
          href="/"
          className="mt-10 inline-flex rounded-full bg-white px-7 py-3 text-sm font-medium text-black transition hover:scale-105"
        >
          Back to Summit8K
        </a>
      </div>
    </main>
  );
}