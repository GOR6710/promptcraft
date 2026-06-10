import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/db";
import { slugify } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { title, content, description, categoryId, modelId } = body;

    if (!title || !content) {
      return NextResponse.json({ error: "Title and content are required" }, { status: 400 });
    }

    // Generate unique slug
    let slug = slugify(title);
    const existing = await prisma.prompt.findUnique({ where: { slug } });
    if (existing) {
      slug = `${slug}-${Date.now()}`;
    }

    const prompt = await prisma.prompt.create({
      data: {
        title,
        slug,
        content,
        description: description || "",
        categoryId: categoryId || null,
        modelId: modelId || null,
        authorId: session.user.id,
        status: "published",
      },
    });

    return NextResponse.json(prompt, { status: 201 });
  } catch (error) {
    console.error("Create prompt error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
