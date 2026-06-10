import Link from "next/link";
import prisma from "@/lib/db";
import { HomeHero } from "@/components/prompts/home-hero";
import { PromptCard } from "@/components/prompts/prompt-card";
import { Sparkles, Zap, Users, TrendingUp } from "lucide-react";

async function getTrendingPrompts() {
  return prisma.prompt.findMany({
    where: { status: "published" },
    orderBy: { viewsCount: "desc" },
    take: 6,
    include: {
      model: { select: { name: true, slug: true } },
      category: { select: { name: true, slug: true } },
      author: { select: { name: true, image: true } },
    },
  });
}

async function getLatestPrompts() {
  return prisma.prompt.findMany({
    where: { status: "published" },
    orderBy: { createdAt: "desc" },
    take: 6,
    include: {
      model: { select: { name: true, slug: true } },
      category: { select: { name: true, slug: true } },
      author: { select: { name: true, image: true } },
    },
  });
}

async function getStats() {
  const [promptsCount, usersCount, categoriesCount, modelsCount] = await Promise.all([
    prisma.prompt.count({ where: { status: "published" } }),
    prisma.user.count(),
    prisma.category.count(),
    prisma.aiModel.count(),
  ]);
  return { promptsCount, usersCount, categoriesCount, modelsCount };
}

export default async function Home() {
  const [trending, latest, stats] = await Promise.all([
    getTrendingPrompts(),
    getLatestPrompts(),
    getStats(),
  ]);

  return (
    <div>
      <HomeHero />

      {/* Stats */}
      <section className="py-12 bg-white dark:bg-zinc-950 border-y border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center gap-2">
              <Sparkles className="h-8 w-8 text-zinc-900 dark:text-zinc-100" />
              <div className="text-2xl font-bold">{stats.promptsCount.toLocaleString()}+</div>
              <div className="text-sm text-zinc-500 dark:text-zinc-400">Prompts</div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Users className="h-8 w-8 text-zinc-900 dark:text-zinc-100" />
              <div className="text-2xl font-bold">{stats.usersCount.toLocaleString()}+</div>
              <div className="text-sm text-zinc-500 dark:text-zinc-400">Creators</div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Zap className="h-8 w-8 text-zinc-900 dark:text-zinc-100" />
              <div className="text-2xl font-bold">{stats.categoriesCount}+</div>
              <div className="text-sm text-zinc-500 dark:text-zinc-400">Categories</div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <TrendingUp className="h-8 w-8 text-zinc-900 dark:text-zinc-100" />
              <div className="text-2xl font-bold">{stats.modelsCount}+</div>
              <div className="text-sm text-zinc-500 dark:text-zinc-400">AI Models</div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Prompts */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">Trending Prompts</h2>
              <p className="text-zinc-500 dark:text-zinc-400 mt-1">
                Most popular prompts this week
              </p>
            </div>
            <Link
              href="/prompts?sort=trending"
              className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              View all &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trending.map((prompt) => (
              <PromptCard key={prompt.id} prompt={prompt} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Prompts */}
      <section className="py-16 bg-white dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">Latest Prompts</h2>
              <p className="text-zinc-500 dark:text-zinc-400 mt-1">
                Fresh prompts from the community
              </p>
            </div>
            <Link
              href="/prompts?sort=newest"
              className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              View all &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {latest.map((prompt) => (
              <PromptCard key={prompt.id} prompt={prompt} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Share Your Prompts?
          </h2>
          <p className="text-lg text-zinc-500 dark:text-zinc-400 mb-8">
            Join our community of prompt engineers and share your best AI prompts with the world.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/submit"
              className="inline-flex h-11 items-center justify-center rounded-lg bg-zinc-900 px-8 text-sm font-medium text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              Submit a Prompt
            </Link>
            <Link
              href="/prompts"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-zinc-200 bg-white px-8 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-800"
            >
              Browse Prompts
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
