import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | PromptCraft",
  description: "Privacy policy for PromptCraft.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 prose prose-zinc dark:prose-invert">
      <h1>Privacy Policy</h1>
      <p>Last updated: June 10, 2026</p>
      <h2>1. Information We Collect</h2>
      <p>We collect information you provide directly, such as your name, email address, and profile information when you create an account. We also collect information about your use of the platform, including prompts you create, save, and interact with.</p>
      <h2>2. How We Use Information</h2>
      <p>We use the information to provide and improve our services, personalize your experience, communicate with you, and ensure the security of our platform.</p>
      <h2>3. Data Sharing</h2>
      <p>We do not sell your personal information. We may share anonymized, aggregated data for analytics purposes.</p>
      <h2>4. Contact</h2>
      <p>For privacy-related questions, contact us at privacy@promptcraft.dev.</p>
    </div>
  );
}
