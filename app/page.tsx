"use client";

import React, { useEffect, useState } from "react";
import NavBar from "./components/NavBar";

interface NewsItem {
  id: number;
  title: string;
  summary: string;
  link: string;
  category: string;
  sourceName: string;
  publishedAt: string;
}

export default function HomePage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("Sve");

  async function loadNews(category: string) {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (category !== "Sve") {
        params.append("category", category);
      }
      const res = await fetch(`/api/news?${params.toString()}`);
      const data = await res.json();
      setNews(data);
    } catch (error) {
      console.error("Greška pri učitavanju vesti:", error);
    }
    setLoading(false);
  }

  React.useEffect(() => {
    loadNews(selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <NavBar selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />
      <main className="max-w-7xl mx-auto p-6">
        {loading && <p className="text-center text-gray-500">Učitavanje vesti...</p>}
        {!loading && news.length === 0 && <p className="text-center text-gray-500">Nema rezultata za izabranu kategoriju.</p>}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded shadow hover:shadow-lg transition p-4 flex flex-col justify-between"
            >
              <div>
                <h2 className="text-lg font-semibold mb-1">{item.title}</h2>
                <p className="text-gray-600 text-sm line-clamp-3 mb-3">{item.summary}</p>
              </div>

              <div className="flex flex-col">
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-red-600 font-semibold hover:underline mb-3"
                >
                  Detaljnije
                </a>

                <div className="mt-auto text-xs text-gray-400 flex flex-wrap gap-x-2 gap-y-1">
                  <span>{item.sourceName}</span>
                  <span>&bull;</span>
                  <span>{item.category}</span>
                  <span>&bull;</span>
                  <span>
                    {new Date(item.publishedAt).toLocaleDateString()}{" "}
                    {new Date(item.publishedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
