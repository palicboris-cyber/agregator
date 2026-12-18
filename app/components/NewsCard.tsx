"use client";

import React from "react";

interface NewsCardProps {
  title: string;
  summary?: string;
  imageUrl?: string;
  sourceName: string;
  publishedAt: string;
  link: string;
}

export default function NewsCard({ title, summary, imageUrl, sourceName, publishedAt, link }: NewsCardProps) {
  const publishedDate = new Date(publishedAt);
  const timeDiff = Math.floor((Date.now() - publishedDate.getTime()) / 60000);

  const timeAgo = timeDiff < 60
    ? `${timeDiff} min`
    : timeDiff < 1440
      ? `${Math.floor(timeDiff / 60)} h`
      : `${Math.floor(timeDiff / 1440)} d`;

  return (
    <div className="max-w-md mx-auto rounded-lg overflow-hidden shadow-md mb-6 bg-white hover:shadow-lg transition-shadow">
      {imageUrl && (
        <img src={imageUrl} alt={title} className="w-full h-48 object-cover" />
      )}
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{title}</h3>
        {summary && <p className="text-gray-700 text-sm line-clamp-3 mb-4">{summary}</p>}
        
        <a href={link} target="_blank" rel="noopener noreferrer"
          className="inline-block px-4 py-2 text-blue-600 border border-blue-600 rounded hover:bg-blue-600 hover:text-white transition-colors text-sm font-medium"
        >
          Detaljnije
        </a>

        <div className="flex justify-between text-xs text-gray-500 mt-3">
          <span>{sourceName}</span>
          <span>{timeAgo} ago</span>
        </div>
      </div>
    </div>
  );
}
