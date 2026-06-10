import { Suspense } from "react";
import Link from "next/link";
import prisma from "@/lib/db";
import { PromptCard } from "@/components/prompts/prompt-card";
import { SearchBar } from "@/components/prompts/search-bar";
import { Skeleton } from "@/components/ui/skeleton";
import { generateSEO } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = generateSEO({
  title: "Browse AI Prompts",
  description: "Browse thousands of free AI prompts for ChatGPT, Claude, Midjourney, DALL-E, Gemini and more. Filter by model, category, and search by keyword.",
});

const ITEMS_PER_PAGE = 12;

interface PageProps {
  searchParams: Promise<{
    q?: string;
    model?: string;
    category?: string;
    sort?: string;
    page?: string;
  }>;
}

async function PromptList({ searchParams }: { searchParams: PageProps["searchParams"] }) {
  const params = await searchParams;
  const q = params.q || "";
  const model = params.model || "";
  const category = params.category || "";
  const sort = params.sort || "newest";
  const page = parseInt(params.page || "1");

  const where: any = { status: "published" };

  if (q) {
    where.OR = [
      { title: { contains: q, mode: "insensitive" } },
      { content: { contains: q, mode: "insensitive" } },
      { description: { contains: q, mode: "insensitive" } },
    ];
  }
  if (model) {
    where.model = { slug: model };
  }
  if (category) {
    where.category = { slug: category };
  }

  const orderBy: any =
    sort === "trending"
      ? { viewsCount: "desc" }
      : sort === "popular"
        ? { likesCount: "desc" }
        : { createdAt: "desc" };

  const [prompts, totalCount] = await Promise.all([
    prisma.prompt.findMany({
      where,
      orderBy,
      skip: (page - 1) * ITEMS_PER_PAGE,
      take: ITEMS_PER_PAGE,
      include: {
        model: { select: { name: true, slug: true } },
        category: { select: { name: true, slug: true } },
        author: { select: { name: true, image: true } },
      },
    }),
    prisma.prompt.count({ where }),
  ]);

  const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);

  return (
    <div>
      {q && (
        <p className="mb-4 text-zinc-500 dark:text-zinc-400">
          {totalCount} {totalCount === 1 ? "result" : "results"} for &quot;{q}&quot;
        </p>
      )}

      {totalCount === 0 ? (
        <div className="text-center py-20">
          <h3 className="text-xl font-semibold mb-2">No prompts found</h3>
          <p className="text-zinc-500 dark:text-zinc-400 mb-6">
            Try adjusting your search or filters to find what you&apos;re looking for.
          </p>
          <Link
            href="/submit"
            className="text-sm font-medium text-zinc-900 hover:underline dark:text-zinc-100"
          >
            Be the first to submit a prompt &rarr;
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {prompts.map((prompt) => (
              <PromptCard key={prompt.id} prompt={prompt} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-12">
              {page > 1 && (
                <Link
                  href={`/prompts?${new URLSearchParams({ ...params, page: String(page - 1) }).toString()}`}
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-zinc-200 px-4 text-sm hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-800"
                >
                  Previous
                </Link>
              )}
              <span className="text-sm text-zinc-500 dark:text-zinc-400">
                Page {page} of {totalPages}
              </span>
              {page < totalPages && (
                <Link
                  href={`/prompts?${new URLSearchParams({ ...params, page: String(page + 1) }).toString()}`}
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-zinc-200 px-4 text-sm hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-800"
                >
                  Next
                </Link>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

function PromptListSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
          <div className="flex gap-2">
            <Skeleton className="h-5 w-16 rounded-full" />
            <Skeleton className="h-5 w-20 rounded-full" />
          </div>
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
          <div className="flex justify-between">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-16" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default async function PromptsPage({ searchParams }: PageProps) {
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Browse AI Prompts</h1>
        <SearchBar defaultValue={params.q} />
      </div>

      <div className="flex flex-wrap items-center gap-4 mb-8">
        <div className="flex items-center gap-2">
          <label className="text-sm text-zinc-500 dark:text-zinc-400">Sort:</label>
          <div className="flex rounded-lg border border-zinc-200 dark:border-zinc-800 overflow-hidden">
            {[
              { value: "newest", label: "Newest" },
              { value: "trending", label: "Trending" },
              { value: "popular", label: "Popular" },
            ].map((s) => (
              <Link
                key={s.value}
                href={`/prompts?${new URLSearchParams({ ...params, sort: s.value }).toString()}`}
                className={`px-3 py-1.5 text-sm ${
                  (params.sort || "newest") === s.value
                    ? "bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900"
                    : "hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                {s.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <Suspense fallback={<PromptListSkeleton />}>
        <PromptList searchParams={searchParams} />
      </Suspense>

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Browse AI Prompts",
            description: "Browse thousands of free AI prompts",
            url: `${process.env.NEXT_PUBLIC_SITE_URL}/prompts`,
            isPartOf: {
              "@type": "WebSite",
              name: "PromptCraft",
              url: process.env.NEXT_PUBLIC_SITE_URL,
            },
          }),
        }}
      />
    </div>
  );
}
