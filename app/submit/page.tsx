import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import prisma from "@/lib/db";
import { SubmitForm } from "./submit-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Submit Prompt | PromptCraft",
  description: "Share your AI prompts with the PromptCraft community.",
};

async function getOptions() {
  const [categories, models] = await Promise.all([
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    prisma.aiModel.findMany({ orderBy: { name: "asc" } }),
  ]);
  return { categories, models };
}

export default async function SubmitPage() {
  const session = await auth();
  if (!session) redirect("/login");

  const { categories, models } = await getOptions();

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Submit a Prompt</h1>
        <p className="text-zinc-500 dark:text-zinc-400">
          Share your best AI prompts with the community. Be descriptive and accurate.
        </p>
      </div>
      <SubmitForm categories={categories} models={models} />
    </div>
  );
}
