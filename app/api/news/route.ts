import { NextResponse } from "next/server";
import { prisma } from "../../../db/client";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  // Pravi filter: samo vesti sa ne-praznim summary
  const where: any = {
    summary: {
      not: "",
    },
  };

  if (category && category !== "Sve") {
    where.category = category;
  }

  const news = await prisma.news.findMany({
    where,
    orderBy: { publishedAt: "desc" },
    take: 50,
  });

  return NextResponse.json(news);
}
