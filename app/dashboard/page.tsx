import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import prisma from "@/lib/db";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Bookmark, Heart, FileText } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard | PromptCraft",
  description: "Your PromptCraft dashboard.",
};

export default async function DashboardPage() {
  const session = await auth();
  if (!session) redirect("/login");

  const [myPrompts, collections] = await Promise.all([
    prisma.prompt.findMany({
      where: { authorId: session.user.id },
      orderBy: { createdAt: "desc" },
      include: {
        model: { select: { name: true } },
        category: { select: { name: true } },
      },
    }),
    prisma.collection.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
      include: {
        prompt: {
          include: {
            model: { select: { name: true } },
            author: { select: { name: true } },
          },
        },
      },
      take: 10,
    }),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-zinc-500 dark:text-zinc-400">Welcome back, {session.user.name}</p>
        </div>
        <Link href="/submit">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Prompt
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <FileText className="h-4 w-4" />
              My Prompts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{myPrompts.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <Bookmark className="h-4 w-4" />
              Saved Prompts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{collections.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <Heart className="h-4 w-4" />
              Total Likes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">
              {myPrompts.reduce((sum, p) => sum + p.likesCount, 0)}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* My Prompts */}
        <div>
          <h2 className="text-xl font-bold mb-4">My Prompts</h2>
          {myPrompts.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <FileText className="h-12 w-12 text-zinc-300 dark:text-zinc-600 mx-auto mb-4" />
                <p className="text-zinc-500 mb-4">You haven&apos;t created any prompts yet.</p>
                <Link href="/submit">
                  <Button>Create Your First Prompt</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {myPrompts.map((prompt) => (
                <Link key={prompt.id} href={`/prompts/${prompt.slug}`}>
                  <Card hover className="p-4">
                    <h3 className="font-semibold mb-2">{prompt.title}</h3>
                    <div className="flex items-center gap-2">
                      {prompt.model && <Badge variant="secondary">{prompt.model.name}</Badge>}
                      <span className="text-xs text-zinc-400">{formatDate(prompt.createdAt)}</span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Saved Prompts */}
        <div>
          <h2 className="text-xl font-bold mb-4">Saved Prompts</h2>
          {collections.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Bookmark className="h-12 w-12 text-zinc-300 dark:text-zinc-600 mx-auto mb-4" />
                <p className="text-zinc-500 mb-4">You haven&apos;t saved any prompts yet.</p>
                <Link href="/prompts">
                  <Button variant="outline">Browse Prompts</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {collections.map((col) => (
                <Link key={col.id} href={`/prompts/${col.prompt.slug}`}>
                  <Card hover className="p-4">
                    <h3 className="font-semibold mb-2">{col.prompt.title}</h3>
                    <div className="flex items-center gap-2">
                      {col.prompt.model && <Badge variant="secondary">{col.prompt.model.name}</Badge>}
                      <span className="text-xs text-zinc-400">
                        by {col.prompt.author.name}
                      </span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
