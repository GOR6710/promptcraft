import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/db";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  try {
    const body = await request.json();
    const { action } = body;

    if (action === "like") {
      await prisma.like.upsert({
        where: { userId_promptId: { userId: session.user.id, promptId: id } },
        create: { userId: session.user.id, promptId: id },
        update: {},
      });
      await prisma.prompt.update({ where: { id }, data: { likesCount: { increment: 1 } } });
    } else if (action === "unlike") {
      await prisma.like.deleteMany({
        where: { userId: session.user.id, promptId: id },
      });
      await prisma.prompt.update({ where: { id }, data: { likesCount: { decrement: 1 } } });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Like error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
