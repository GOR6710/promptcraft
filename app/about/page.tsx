import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | PromptCraft",
  description: "Learn about PromptCraft - the community-driven AI prompt marketplace.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">About PromptCraft</h1>

      <div className="prose prose-zinc dark:prose-invert max-w-none space-y-6">
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          PromptCraft is the community-driven marketplace for AI prompts. We believe that great prompts
          should be accessible to everyone, and that prompt creators deserve recognition for their work.
        </p>

        <h2 className="text-2xl font-semibold mt-10">Our Mission</h2>
        <p className="text-zinc-600 dark:text-zinc-400">
          As AI becomes increasingly central to how we work and create, the quality of prompts
          determines the quality of output. Our mission is to build the world&apos;s best library of
          AI prompts — free, open, and community-curated.
        </p>

        <h2 className="text-2xl font-semibold mt-10">For Prompt Users</h2>
        <p className="text-zinc-600 dark:text-zinc-400">
          Find the perfect prompt for any task. Browse thousands of community-tested prompts across
          all major AI models. Copy with one click and get better results from your AI tools.
        </p>

        <h2 className="text-2xl font-semibold mt-10">For Prompt Creators</h2>
        <p className="text-zinc-600 dark:text-zinc-400">
          Share your expertise with the world. Publish your best prompts, build your reputation,
          and earn from premium content. Our platform gives you the tools to showcase your
          prompt engineering skills.
        </p>

        <h2 className="text-2xl font-semibold mt-10">Supported AI Models</h2>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-3">
            ChatGPT (OpenAI)
          </div>
          <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-3">
            Claude (Anthropic)
          </div>
          <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-3">
            Gemini (Google)
          </div>
          <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-3">
            Midjourney
          </div>
          <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-3">
            DALL-E (OpenAI)
          </div>
          <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-3">
            Stable Diffusion
          </div>
        </div>
      </div>
    </div>
  );
}
