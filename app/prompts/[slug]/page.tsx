import { notFound } from "next/navigation";
import prisma from "@/lib/db";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PromptCard } from "@/components/prompts/prompt-card";
import { LikeButton } from "@/components/prompts/like-button";
import { CopyButton } from "@/components/prompts/copy-button";
import { CollectionButton } from "@/components/prompts/collection-button";
import { promptSEO } from "@/lib/seo";
import { formatDate, formatNumber } from "@/lib/utils";
import { auth } from "@/lib/auth";
import { Heart, Copy, Eye, Calendar, User, Tag } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const prompt = await prisma.prompt.findUnique({
    where: { slug },
    include: { category: true, model: true },
  });
  if (!prompt) return {};
  return promptSEO(prompt);
}

async function getRelatedPrompts(promptId: string, categoryId: string | null) {
  return prisma.prompt.findMany({
    where: {
      status: "published",
      id: { not: promptId },
      ...(categoryId ? { categoryId } : {}),
    },
    take: 4,
    orderBy: { viewsCount: "desc" },
    include: {
      model: { select: { name: true, slug: true } },
      category: { select: { name: true, slug: true } },
      author: { select: { name: true, image: true } },
    },
  });
}

export default async function PromptDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const session = await auth();

  const prompt = await prisma.prompt.findUnique({
    where: { slug },
    include: {
      model: true,
      category: true,
      author: { select: { id: true, name: true, image: true } },
    },
  });

  if (!prompt || prompt.status !== "published") notFound();

  // Increment view count
  await prisma.prompt.update({
    where: { id: prompt.id },
    data: { viewsCount: { increment: 1 } },
  });

  const [related, isLiked, isCollected] = await Promise.all([
    getRelatedPrompts(prompt.id, prompt.categoryId),
    session
      ? prisma.like.findUnique({
          where: { userId_promptId: { userId: session.user.id, promptId: prompt.id } },
        })
      : null,
    session
      ? prisma.collection.findUnique({
          where: { userId_promptId: { userId: session.user.id, promptId: prompt.id } },
        })
      : null,
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              {prompt.model && (
                <Link href={`/prompts?model=${prompt.model.slug}`}>
                  <Badge>{prompt.model.name}</Badge>
                </Link>
              )}
              {prompt.category && (
                <Link href={`/prompts?category=${prompt.category.slug}`}>
                  <Badge variant="secondary">{prompt.category.name}</Badge>
                </Link>
              )}
            </div>
            <h1 className="text-3xl font-bold mb-4">{prompt.title}</h1>
            {prompt.description && (
              <p className="text-lg text-zinc-500 dark:text-zinc-400">{prompt.description}</p>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <CopyButton promptId={prompt.id} content={prompt.content} initialCount={prompt.copiesCount} />
            <LikeButton
              promptId={prompt.id}
              initialLiked={!!isLiked}
              initialCount={prompt.likesCount}
              isAuthenticated={!!session}
            />
            <CollectionButton
              promptId={prompt.id}
              initialCollected={!!isCollected}
              isAuthenticated={!!session}
            />
          </div>

          {/* Prompt Content */}
          <Card>
            <CardContent className="p-6">
              <pre className="whitespace-pre-wrap font-mono text-sm bg-zinc-100 dark:bg-zinc-900 rounded-lg p-4 overflow-x-auto">
                {prompt.content}
              </pre>
            </CardContent>
          </Card>

          {/* Author */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-sm font-bold">
              {prompt.author.name?.[0]?.toUpperCase() || "?"}
            </div>
            <div>
              <p className="font-medium text-sm">{prompt.author.name || "Anonymous"}</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Joined {formatDate(prompt.createdAt)}
              </p>
            </div>
          </div>

          {/* Related Prompts */}
          {related.length > 0 && (
            <div>
              <h2 className="text-xl font-bold mb-4">Related Prompts</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map((p) => (
                  <PromptCard key={p.id} prompt={p} />
                ))}
              </div>
            </div>
          )}

          {/* Structured Data */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "CreativeWork",
                name: prompt.title,
                description: prompt.description || prompt.content.slice(0, 200),
                author: { "@type": "Person", name: prompt.author.name },
                dateCreated: prompt.createdAt.toISOString(),
                dateModified: prompt.updatedAt.toISOString(),
                url: `${process.env.NEXT_PUBLIC_SITE_URL}/prompts/${prompt.slug}`,
                interactionStatistic: [
                  {
                    "@type": "InteractionCounter",
                    interactionType: "LikeAction",
                    userInteractionCount: prompt.likesCount,
                  },
                ],
              }),
            }}
          />
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardContent className="p-5 space-y-3">
              <h3 className="font-semibold text-sm">Prompt Stats</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                  <Eye className="h-4 w-4" />
                  <span>{formatNumber(prompt.viewsCount + 1)} views</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                  <Heart className="h-4 w-4" />
                  <span>{formatNumber(prompt.likesCount)} likes</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                  <Copy className="h-4 w-4" />
                  <span>{formatNumber(prompt.copiesCount)} copies</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(prompt.createdAt)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <h3 className="font-semibold text-sm mb-3">Share</h3>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                  }}
                >
                  Copy Link
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
