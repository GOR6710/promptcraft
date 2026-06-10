import Link from "next/link";

export function HomeHero() {
  return (
    <section className="py-20 md:py-28 text-center bg-white dark:bg-zinc-950">
      <div className="mx-auto max-w-4xl px-4">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Discover the Best{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-900 to-zinc-500 dark:from-zinc-100 dark:to-zinc-400">
            AI Prompts
          </span>
        </h1>
        <p className="text-lg md:text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto mb-8">
          Browse thousands of community-curated prompts for ChatGPT, Claude, Midjourney,
          DALL-E, Gemini, and more. Find, copy, and create.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/prompts"
            className="inline-flex h-12 items-center justify-center rounded-lg bg-zinc-900 px-6 text-base font-medium text-zinc-50 hover:bg-zinc-800 transition-colors dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Browse Prompts
          </Link>
          <Link
            href="/submit"
            className="inline-flex h-12 items-center justify-center rounded-lg border border-zinc-200 bg-white px-6 text-base font-medium hover:bg-zinc-50 transition-colors dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900"
          >
            Share Your Prompt
          </Link>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {["ChatGPT", "Claude", "Midjourney", "DALL-E", "Gemini", "Stable Diffusion"].map(
            (model) => (
              <Link
                key={model}
                href={`/prompts?model=${model.toLowerCase().replace(/\s+/g, "-")}`}
                className="inline-flex items-center rounded-full border border-zinc-200 px-3 py-1 text-sm text-zinc-600 hover:bg-zinc-100 transition-colors dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800"
              >
                {model}
              </Link>
            )
          )}
        </div>
      </div>
    </section>
  );
}
