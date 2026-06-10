"use client";

import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

interface CopyButtonProps {
  promptId: string;
  content: string;
  initialCount: number;
}

export function CopyButton({ promptId, content, initialCount }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const [count, setCount] = useState(initialCount);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setCount((c) => c + 1);

    // Track copy
    fetch(`/api/prompts/${promptId}/copy`, { method: "POST" }).catch(() => {});

    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Button
      variant={copied ? "default" : "outline"}
      size="sm"
      onClick={handleCopy}
      className="gap-2"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4" /> Copied
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" /> Copy Prompt ({count})
        </>
      )}
    </Button>
  );
}
