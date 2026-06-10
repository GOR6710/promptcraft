import Link from "next/link";
import type { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog | PromptCraft",
  description: "Tips, tutorials, and insights on AI prompt engineering, prompt crafting, and getting the most out of AI tools.",
};

const posts = [
  {
    title: "How to Write Effective ChatGPT Prompts: A Complete Guide",
    slug: "how-to-write-effective-chatgpt-prompts",
    excerpt: "Master the art of crafting prompts that get consistently great results from ChatGPT. Learn about context, specificity, and the key techniques.",
    date: "2026-06-08",
  },
  {
    title: "10 Midjourney Prompts for Stunning Logo Designs",
    slug: "midjourney-prompts-logo-designs",
    excerpt: "Discover 10 carefully crafted Midjourney prompts that produce professional, memorable logo designs for any brand.",
    date: "2026-06-05",
  },
  {
    title: "Claude vs ChatGPT: Which AI Model Has Better Prompts?",
    slug: "claude-vs-chatgpt-prompts",
    excerpt: "A detailed comparison of how Claude and ChatGPT respond to different prompt styles, and which model works best for different tasks.",
    date: "2026-06-01",
  },
  {
    title: "The Ultimate Guide to Prompt Engineering in 2026",
    slug: "ultimate-prompt-engineering-guide-2026",
    excerpt: "Everything you need to know about prompt engineering in 2026: from basic techniques to advanced strategies used by professionals.",
    date: "2026-05-28",
  },
  {
    title: "How AI Prompts Are Transforming Content Marketing",
    slug: "ai-prompts-transforming-content-marketing",
    excerpt: "See how content marketers are using AI prompts to scale their content production while maintaining quality and brand voice.",
    date: "2026-05-20",
  },
  {
    title: "Getting Started with Stable Diffusion Prompts",
    slug: "getting-started-stable-diffusion-prompts",
    excerpt: "A beginner-friendly guide to writing effective prompts for Stable Diffusion, including key parameters and style modifiers.",
    date: "2026-05-15",
  },
];

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="text-4xl font-bold mb-2">Blog</h1>
      <p className="text-lg text-zinc-500 dark:text-zinc-400 mb-8">
        Tips, tutorials, and insights on AI prompt engineering.
      </p>

      <div className="grid gap-6">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`}>
            <Card hover>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
                <p className="text-zinc-500 dark:text-zinc-400 mb-3">{post.excerpt}</p>
                <p className="text-sm text-zinc-400">{formatDate(post.date)}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
