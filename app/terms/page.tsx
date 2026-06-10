import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | PromptCraft",
  description: "Terms of service for PromptCraft.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 prose prose-zinc dark:prose-invert">
      <h1>Terms of Service</h1>
      <p>Last updated: June 10, 2026</p>
      <h2>1. Acceptance of Terms</h2>
      <p>By using PromptCraft, you agree to these terms. If you do not agree, do not use our services.</p>
      <h2>2. User Content</h2>
      <p>You retain ownership of prompts you submit. By submitting, you grant PromptCraft a non-exclusive license to display and distribute your content on the platform.</p>
      <h2>3. Acceptable Use</h2>
      <p>Do not submit content that is illegal, harmful, or violates others&apos; rights. We reserve the right to remove content and suspend accounts that violate these terms.</p>
      <h2>4. Disclaimer</h2>
      <p>PromptCraft is provided &quot;as is&quot; without warranties. We are not responsible for the outcomes of AI prompts found on our platform.</p>
    </div>
  );
}
