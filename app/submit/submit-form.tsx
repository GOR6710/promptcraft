"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";

interface SubmitFormProps {
  categories: { id: string; name: string; slug: string }[];
  models: { id: string; name: string; slug: string }[];
}

export function SubmitForm({ categories, models }: SubmitFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get("title") as string,
      content: formData.get("content") as string,
      description: formData.get("description") as string,
      categoryId: formData.get("categoryId") as string,
      modelId: formData.get("modelId") as string,
    };

    if (!data.title || !data.content) {
      setError("Title and content are required.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/prompts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to submit");
      }

      const prompt = await res.json();
      router.push(`/prompts/${prompt.slug}`);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600 dark:border-red-800 dark:bg-red-950 dark:text-red-400">
          {error}
        </div>
      )}

      <div className="space-y-2">
        <label className="text-sm font-medium">
          Prompt Title <span className="text-red-500">*</span>
        </label>
        <Input
          name="title"
          placeholder="e.g., Professional Email Writer for Business Communication"
          required
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">AI Model</label>
        <Select
          name="modelId"
          options={[
            { value: "", label: "Select a model..." },
            ...models.map((m) => ({ value: m.id, label: m.name })),
          ]}
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Category</label>
        <Select
          name="categoryId"
          options={[
            { value: "", label: "Select a category..." },
            ...categories.map((c) => ({ value: c.id, label: c.name })),
          ]}
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Description</label>
        <Textarea
          name="description"
          placeholder="Brief description of what this prompt does and how to use it..."
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">
          Prompt Content <span className="text-red-500">*</span>
        </label>
        <Textarea
          name="content"
          placeholder="Paste your prompt here..."
          rows={8}
          required
          className="font-mono text-sm"
        />
      </div>

      <Button type="submit" disabled={loading} size="lg">
        {loading ? "Submitting..." : "Submit Prompt"}
      </Button>
    </form>
  );
}
