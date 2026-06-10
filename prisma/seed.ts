import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Create seed user
  const seedUser = await prisma.user.upsert({
    where: { email: "seed@promptcraft.dev" },
    update: {},
    create: {
      id: "seed",
      email: "seed@promptcraft.dev",
      name: "PromptCraft Team",
    },
  });
  console.log("Seed user created");

  // Seed categories
  const categories = await Promise.all([
    prisma.category.create({
      data: { name: "Writing", slug: "writing", description: "Prompts for writing, editing, and content creation" },
    }),
    prisma.category.create({
      data: { name: "Coding", slug: "coding", description: "Prompts for programming, debugging, and code generation" },
    }),
    prisma.category.create({
      data: { name: "Marketing", slug: "marketing", description: "Prompts for marketing, copywriting, and strategy" },
    }),
    prisma.category.create({
      data: { name: "Design", slug: "design", description: "Prompts for graphic design, UI/UX, and creative work" },
    }),
    prisma.category.create({
      data: { name: "Business", slug: "business", description: "Prompts for business strategy, analysis, and planning" },
    }),
    prisma.category.create({
      data: { name: "Education", slug: "education", description: "Prompts for learning, teaching, and education" },
    }),
    prisma.category.create({
      data: { name: "Creative", slug: "creative", description: "Prompts for storytelling, poetry, and creative projects" },
    }),
    prisma.category.create({
      data: { name: "Productivity", slug: "productivity", description: "Prompts for productivity, organization, and workflow" },
    }),
  ]);

  // Seed AI models
  const models = await Promise.all([
    prisma.aiModel.create({
      data: { name: "ChatGPT", slug: "chatgpt", provider: "OpenAI", type: "text", description: "OpenAI's conversational AI model" },
    }),
    prisma.aiModel.create({
      data: { name: "Claude", slug: "claude", provider: "Anthropic", type: "text", description: "Anthropic's helpful and harmless AI assistant" },
    }),
    prisma.aiModel.create({
      data: { name: "Gemini", slug: "gemini", provider: "Google", type: "text", description: "Google's multimodal AI model" },
    }),
    prisma.aiModel.create({
      data: { name: "Midjourney", slug: "midjourney", provider: "Midjourney", type: "image", description: "AI image generation from text prompts" },
    }),
    prisma.aiModel.create({
      data: { name: "DALL-E", slug: "dall-e", provider: "OpenAI", type: "image", description: "OpenAI's image generation model" },
    }),
    prisma.aiModel.create({
      data: { name: "Stable Diffusion", slug: "stable-diffusion", provider: "Stability AI", type: "image", description: "Open-source image generation model" },
    }),
  ]);

  // Seed sample prompts
  const prompts = [
    {
      title: "Professional Email Writer",
      slug: "professional-email-writer",
      content: `You are a professional email writer. Your task is to write clear, concise, and effective emails for any business context.

Follow these guidelines:
1. Use a professional and appropriate tone
2. Keep the email concise and to the point
3. Include a clear subject line
4. Structure with greeting, body, and closing
5. Adapt tone based on the recipient and context

Before writing, ask me:
- Who is the recipient?
- What is the purpose of the email?
- Key points to include
- Desired tone (formal, casual, urgent, etc.)`,
      description: "Generate professional business emails with the right tone, structure, and clarity for any situation.",
      categorySlug: "writing",
      modelSlug: "chatgpt",
    },
    {
      title: "Code Review Assistant",
      slug: "code-review-assistant",
      content: `You are an expert code reviewer. Analyze the provided code and provide a thorough review covering:

1. **Bugs & Logic Errors**: Identify any bugs, logical errors, or edge cases not handled
2. **Performance**: Suggest performance optimizations
3. **Code Quality**: Comment on readability, naming conventions, and maintainability
4. **Security**: Flag any security vulnerabilities
5. **Best Practices**: Suggest alignment with industry best practices

Format your response with clear sections and provide specific examples for improvements. Be constructive and educational.`,
      description: "Get professional code reviews covering bugs, performance, security, and best practices.",
      categorySlug: "coding",
      modelSlug: "claude",
    },
    {
      title: "SEO Blog Post Generator",
      slug: "seo-blog-post-generator",
      content: `You are an expert SEO content writer. Write a comprehensive, SEO-optimized blog post on the given topic.

Requirements:
- Target keyword: include naturally in title, first paragraph, and 2-3 subheadings
- Length: 1500-2500 words
- Structure: H1 title, H2 sections, H3 subsections
- Include: meta description, introduction, key takeaways, conclusion
- Add: 3-5 internal link suggestions, 2-3 external reference suggestions
- Optimize for readability: short paragraphs, bullet points where appropriate
- Include a compelling CTA at the end

Tone: Professional but conversational, authoritative but accessible.`,
      description: "Generate SEO-optimized blog posts that rank well and engage readers.",
      categorySlug: "marketing",
      modelSlug: "chatgpt",
    },
    {
      title: "UI/UX Design Critique",
      slug: "ui-ux-design-critique",
      content: `You are a senior UI/UX designer. Review the described design and provide a detailed critique focusing on:

1. **Visual Hierarchy**: Is information organized logically?
2. **Usability**: Are interactions intuitive and accessible?
3. **Consistency**: Are design patterns consistent throughout?
4. **Responsiveness**: How well does it adapt to different screens?
5. **Accessibility**: Color contrast, text size, keyboard navigation
6. **Micro-interactions**: Feedback, transitions, loading states

Provide specific, actionable suggestions for improvement. Use design terminology (affordance, Fitts's law, Hick's law, etc.) where relevant.`,
      description: "Get professional UI/UX design feedback with specific, actionable improvement suggestions.",
      categorySlug: "design",
      modelSlug: "claude",
    },
    {
      title: "Business Plan Generator",
      slug: "business-plan-generator",
      content: `You are a business strategy consultant. Help create a comprehensive business plan section by section.

The plan should include:
1. Executive Summary
2. Company Description
3. Market Analysis
4. Product/Service Line
5. Marketing & Sales Strategy
6. Financial Projections
7. Management Team

For each section, ask clarifying questions before generating content. Provide data-backed insights and realistic projections. Include SWOT analysis and competitor analysis where relevant.

Tailor the detail level to whether this is for internal planning or investor presentation.`,
      description: "Create comprehensive business plans with market analysis, financial projections, and strategic planning.",
      categorySlug: "business",
      modelSlug: "gemini",
    },
    {
      title: "Lesson Plan Creator",
      slug: "lesson-plan-creator",
      content: `You are an experienced educator and curriculum designer. Create a detailed lesson plan for the specified topic and grade level.

Include:
1. Learning Objectives (using Bloom's taxonomy)
2. Materials & Resources needed
3. Lesson Structure: Warm-up (5-10 min), Main activity (30-40 min), Wrap-up (5-10 min)
4. Differentiation strategies for different learning levels
5. Assessment methods (formative and summative)
6. Extension activities for advanced students
7. Homework/Follow-up suggestions

Make it engaging, interactive, and aligned with educational standards. Include real-world connections and practical applications.`,
      description: "Create detailed, engaging lesson plans with objectives, activities, and assessment strategies.",
      categorySlug: "education",
      modelSlug: "chatgpt",
    },
    {
      title: "Short Story Generator",
      slug: "short-story-generator",
      content: `You are a creative fiction writer. Write an original short story based on the provided prompt or genre.

Story requirements:
- Length: 800-2000 words
- Include: compelling opening hook, well-developed characters, conflict/tension, satisfying resolution
- Show, don't tell — use vivid sensory details
- Vary sentence structure for rhythm and pacing
- Include dialogue where appropriate

Genre options: literary fiction, sci-fi, fantasy, mystery, romance, horror, magical realism.

Begin by asking me for the genre, theme, or any specific elements I want included.`,
      description: "Generate original short stories with compelling characters and engaging plots.",
      categorySlug: "creative",
      modelSlug: "claude",
    },
    {
      title: "Daily Standup Format",
      slug: "daily-standup-format",
      content: `You are an agile project manager. Help structure an effective daily standup that maximizes team productivity.

For each team member, ask:
1. What did you accomplish yesterday?
2. What will you work on today?
3. Are there any blockers or impediments?

Additional guidance:
- Follow up on blockers immediately after standup
- Identify dependencies between team members' tasks
- Flag risks or timeline concerns
- Celebrate wins and milestones
- Keep it to 15 minutes max
- Suggest parking lot items for deeper discussion after

Format the summary in a way that's easy to share with stakeholders.`,
      description: "Structure effective daily standups that keep your team aligned and productive.",
      categorySlug: "productivity",
      modelSlug: "chatgpt",
    },
  ];

  for (const prompt of prompts) {
    const category = categories.find((c) => c.slug === prompt.categorySlug);
    const model = models.find((m) => m.slug === prompt.modelSlug);

    await prisma.prompt.create({
      data: {
        title: prompt.title,
        slug: prompt.slug,
        content: prompt.content,
        description: prompt.description,
        categoryId: category?.id || null,
        modelId: model?.id || null,
        authorId: "seed",
        status: "published",
        viewsCount: Math.floor(Math.random() * 1000),
        copiesCount: Math.floor(Math.random() * 500),
        likesCount: Math.floor(Math.random() * 200),
      },
    });
  }

  console.log("Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
