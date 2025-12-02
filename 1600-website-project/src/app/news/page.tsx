"use client";

import Link from "next/link";
import { useState } from "react";
import { articles } from "../articles/articles-data";

export default function NewsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = articles.filter(
    (article) =>
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="navbar">
        <Link href="/">Home</Link>
        <Link href="/news">News</Link>
        <Link href="/sign-in">Sign In</Link>
        <Link href="/contact-us">Contact Us</Link>

        <audio controls className="ml-4">
          <source src="/music/funk.mp3" type="audio/mpeg" />
        </audio>

        <div style={{ marginLeft: "auto", marginTop: "-10px" }}>
          <input
            type="search"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="p-1 rounded border border-gray-400 text-white"
          />
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-4 px-4 space-y-6">
  {filteredArticles.length > 0 ? (
    filteredArticles.map((article) => (
      <div
        key={article.slug}
        className="p-6 bg-[#1a1a1a] text-white rounded-xl shadow hover:shadow-lg transition"
      >
        {article.image && (
          <img 
            src={article.image}
            alt={article.title}
            className="w-full h-48 object-cover rounded-lg mb-4"
          />
        )}

        <Link href={`${article.slug}`}>
          <h2 className="text-2xl font-bold mb-2 hover:text-blue-400">
            {article.title}
          </h2>
        </Link>

        <p className="text-gray-300">{article.description}</p>

        <Link
          href={`${article.slug}`}
          className="mt-3 inline-block text-blue-400 underline"
        >
          Read More
        </Link>
      </div>
    ))
  ) : (
    <p className="text-gray-400">No articles found.</p>
  )}
</div>


    </div>
  );
}
