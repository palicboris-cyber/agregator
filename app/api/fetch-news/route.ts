import { NextResponse } from "next/server";
import Parser from "rss-parser";
import { prisma } from "../../../db/client";
import { sources } from "../../../config/sources";

const parser = new Parser();

export async function GET() {
  let addedCount = 0;

  try {
    for (const source of sources) {
      try {
        const feed = await parser.parseURL(source.url);

        for (const item of feed.items) {
          if (!item.link) continue;

          const exists = await prisma.news.findUnique({ where: { link: item.link } });
          if (exists) continue;

          await prisma.news.create({
            data: {
              title: item.title || "Bez naslova",
              summary: item.contentSnippet || "",
              imageUrl: item.enclosure?.url || "",
              link: item.link,
              category: source.category,
              sourceName: source.name,
              publishedAt: item.pubDate ? new Date(item.pubDate) : new Date(),
            },
          });

          addedCount++;
        }
      } catch (err) {
        console.error(`Greška pri obradi izvora ${source.name}:`, err);
      }
    }
  } catch (err) {
    console.error("Opšta greška u fetch-news:", err);
    return NextResponse.json(
      { error: "Došlo je do greške pri osvežavanju vesti." },
      { status: 500 }
    );
  }

  return NextResponse.json({ added: addedCount });
}
