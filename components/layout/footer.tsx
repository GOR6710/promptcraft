import Link from "next/link";
import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 font-bold text-lg mb-3">
              <Sparkles className="h-5 w-5" />
              <span>PromptCraft</span>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              The community-driven AI prompt marketplace. Discover, share, and collect the best prompts.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Browse</h4>
            <div className="flex flex-col gap-2">
              <Link href="/prompts" className="text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">All Prompts</Link>
              <Link href="/categories" className="text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">Categories</Link>
              <Link href="/models" className="text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">AI Models</Link>
              <Link href="/submit" className="text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">Submit Prompt</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Popular</h4>
            <div className="flex flex-col gap-2">
              <Link href="/prompts?model=chatgpt" className="text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">ChatGPT Prompts</Link>
              <Link href="/prompts?model=midjourney" className="text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">Midjourney Prompts</Link>
              <Link href="/prompts?model=claude" className="text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">Claude Prompts</Link>
              <Link href="/prompts?category=writing" className="text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">Writing Prompts</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">About</h4>
            <div className="flex flex-col gap-2">
              <Link href="/about" className="text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">About Us</Link>
              <Link href="/blog" className="text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">Blog</Link>
              <Link href="/privacy" className="text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">Privacy</Link>
              <Link href="/terms" className="text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">Terms</Link>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-zinc-200 dark:border-zinc-800">
          <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
            &copy; {new Date().getFullYear()} PromptCraft. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
