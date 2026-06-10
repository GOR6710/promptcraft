"use client";

import { Button } from "@/components/ui/button";
import { Bookmark } from "lucide-react";
import { useState } from "react";

interface CollectionButtonProps {
  promptId: string;
  initialCollected: boolean;
  isAuthenticated: boolean;
}

export function CollectionButton({ promptId, initialCollected, isAuthenticated }: CollectionButtonProps) {
  const [collected, setCollected] = useState(initialCollected);

  const handleCollect = async () => {
    if (!isAuthenticated) return;

    setCollected(!collected);

    try {
      await fetch("/api/collections", {
        method: collected ? "DELETE" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ promptId }),
      });
    } catch {
      setCollected(!collected);
    }
  };

  return (
    <Button
      variant={collected ? "default" : "outline"}
      size="sm"
      onClick={handleCollect}
      disabled={!isAuthenticated}
      className="gap-2"
    >
      <Bookmark className={`h-4 w-4 ${collected ? "fill-current" : ""}`} />
      {collected ? "Saved" : "Save"}
    </Button>
  );
}
