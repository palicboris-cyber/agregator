"use client";

import React, { useState } from "react";

const categories = [
  "Sve",
  "Politika",
  "Ekonomija",
  "Sport",
  "Tehnologija",
  "Zabava",
  "Svetske",
  "Vreme",
  "Putovanja",
  "Posao",
];

interface NavBarProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function NavBar({ selectedCategory, onCategoryChange }: NavBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="text-2xl font-bold text-red-600 cursor-pointer select-none">Agregator Vesti</div>

        {/* Desktop meni */}
        <ul className="hidden md:flex space-x-6 text-gray-700 font-semibold">
          {categories.map((category) => (
            <li key={category}>
              <button
                onClick={() => onCategoryChange(category)}
                className={`px-3 py-1 rounded-full font-semibold ${
                  selectedCategory === category
                    ? "bg-red-600 text-white"
                    : "hover:bg-red-600 hover:text-white transition-colors"
                }`}
              >
                {category}
              </button>
            </li>
          ))}
        </ul>

        {/* Hamburger meni dugme za mobilne */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobilni meni */}
      {menuOpen && (
        <ul className="md:hidden bg-white px-6 pb-4 space-y-2 text-gray-700 font-semibold border-t border-gray-200">
          {categories.map((category) => (
            <li key={category}>
              <button
                onClick={() => {
                  onCategoryChange(category);
                  setMenuOpen(false);
                }}
                className={`block w-full text-left py-2 rounded ${
                  selectedCategory === category
                    ? "bg-red-600 text-white"
                    : "hover:bg-red-600 hover:text-white transition-colors"
                }`}
              >
                {category}
              </button>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
