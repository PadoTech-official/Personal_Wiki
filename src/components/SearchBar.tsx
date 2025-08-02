"use client";

import { useState } from "react";
import Link from "next/link";

export default function SearchBar() {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<any[]>([]);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!q.trim()) return;
    const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
    const data = await res.json();
    setResults(data);
  }

  return (
    <div className="relative">
      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search..."
          className="border px-2 py-1 rounded w-64"
        />
        <button className="px-3 py-1 bg-gray-200 rounded">Go</button>
      </form>
      {results.length > 0 && (
        <div className="absolute bg-white border mt-1 w-full max-h-60 overflow-y-auto z-50 p-2 shadow">
          {results.map((r) => (
            <Link
              key={r._id}
              href={`/pages/${r._id}`}
              className="block px-2 py-1 hover:bg-gray-100"
            >
              <p className="font-medium">{r.title}</p>
              <p className="text-sm text-gray-600 line-clamp-2">
                {r.summary || r.content?.slice(0, 100)}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
