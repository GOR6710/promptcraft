"use client";

import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { useState } from "react";

interface LikeButtonProps {
  promptId: string;
  initialLiked: boolean;
  initialCount: number;
  isAuthenticated: boolean;
}

export function LikeButton({ promptId, initialLiked, initialCount, isAuthenticated }: LikeButtonProps) {
  const [liked, setLiked] = useState(initialLiked);
  const [count, setCount] = useState(initialCount);

  const handleLike = async () => {
    if (!isAuthenticated) return;

    const newLiked = !liked;
    setLiked(newLiked);
    setCount((c) => (newLiked ? c + 1 : c - 1));

    try {
      await fetch(`/api/prompts/${promptId}/like`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: newLiked ? "like" : "unlike" }),
      });
    } catch {
      setLiked(!newLiked);
      setCount((c) => (newLiked ? c - 1 : c + 1));
    }
  };

  return (
    <Button
      variant={liked ? "default" : "outline"}
      size="sm"
      onClick={handleLike}
      disabled={!isAuthenticated}
      className="gap-2"
    >
      <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
      Like ({count})
    </Button>
  );
}
