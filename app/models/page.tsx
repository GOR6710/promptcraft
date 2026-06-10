import prisma from "@/lib/db";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Models | PromptCraft",
  description: "Browse prompts by AI model: ChatGPT, Claude, Midjourney, DALL-E, Gemini, Stable Diffusion, and more.",
};

export default async function ModelsPage() {
  const models = await prisma.aiModel.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { prompts: true } } },
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">AI Models</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {models.map((model) => (
          <Link key={model.id} href={`/prompts?model=${model.slug}`}>
            <Card hover className="h-full">
              <CardContent className="p-5">
                <h3 className="font-semibold text-lg mb-1">{model.name}</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-3">
                  {model.provider}
                </p>
                <p className="text-sm text-zinc-400 dark:text-zinc-500">
                  {model._count.prompts} prompts
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
