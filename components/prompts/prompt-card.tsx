import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Copy, Eye } from "lucide-react";
import { formatDate, formatNumber, truncate } from "@/lib/utils";

interface PromptCardProps {
  prompt: {
    slug: string;
    title: string;
    description?: string | null;
    content: string;
    viewsCount: number;
    copiesCount: number;
    likesCount: number;
    createdAt: Date;
    model?: { name: string; slug: string } | null;
    category?: { name: string; slug: string } | null;
    author: { name: string | null; image: string | null };
  };
}

export function PromptCard({ prompt }: PromptCardProps) {
  return (
    <Link href={`/prompts/${prompt.slug}`}>
      <Card hover className="h-full transition-all hover:border-zinc-400 dark:hover:border-zinc-600">
        <div className="p-5 flex flex-col h-full">
          <div className="flex items-center gap-2 mb-3">
            {prompt.model && (
              <Badge variant="secondary" className="text-xs">
                {prompt.model.name}
              </Badge>
            )}
            {prompt.category && (
              <Badge variant="outline" className="text-xs">
                {prompt.category.name}
              </Badge>
            )}
          </div>

          <h3 className="font-semibold text-base mb-2 line-clamp-2">
            {prompt.title}
          </h3>

          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4 line-clamp-3 flex-1">
            {prompt.description || truncate(prompt.content, 150)}
          </p>

          <div className="flex items-center justify-between text-xs text-zinc-400 dark:text-zinc-500">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Heart className="h-3.5 w-3.5" />
                {formatNumber(prompt.likesCount)}
              </span>
              <span className="flex items-center gap-1">
                <Copy className="h-3.5 w-3.5" />
                {formatNumber(prompt.copiesCount)}
              </span>
              <span className="flex items-center gap-1">
                <Eye className="h-3.5 w-3.5" />
                {formatNumber(prompt.viewsCount)}
              </span>
            </div>
            <span>{formatDate(prompt.createdAt)}</span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
