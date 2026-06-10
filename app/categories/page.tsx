import prisma from "@/lib/db";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Categories | PromptCraft",
  description: "Browse AI prompt categories: writing, coding, marketing, design, and more.",
};

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { prompts: true } } },
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Browse Categories</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <Link key={cat.id} href={`/prompts?category=${cat.slug}`}>
            <Card hover className="h-full">
              <CardContent className="p-5 flex flex-col h-full">
                <h3 className="font-semibold text-lg mb-1">{cat.name}</h3>
                {cat.description && (
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-3 flex-1">
                    {cat.description}
                  </p>
                )}
                <p className="text-sm text-zinc-400 dark:text-zinc-500">
                  {cat._count.prompts} prompts
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
