"use client";

import React from "react";

interface FilterBarProps {
  category: string;
  setCategory: (cat: string) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

const categories = ["Sve", "Politika", "Ekonomija", "Sport", "Tehnologija"];

export default function FilterBar({ category, setCategory, searchTerm, setSearchTerm }: FilterBarProps) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center mb-6 max-w-4xl mx-auto px-4">
      
      <div className="flex space-x-3 mb-3 sm:mb-0">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium
              ${category === cat ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <input
        type="text"
        placeholder="Pretraži po ključnoj reči..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-full max-w-xs focus:outline-blue-600"
      />
    </div>
  );
}
