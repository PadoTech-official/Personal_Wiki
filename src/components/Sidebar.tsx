"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface PageNode {
  _id: string;
  title: string;
  parentId?: string | null;
  tags: string[];
  children?: PageNode[];
}

function buildTree(pages: PageNode[]): PageNode[] {
  const map = new Map<string, PageNode>();
  pages.forEach((p) => (map.set(p._id, { ...p, children: [] })));
  const roots: PageNode[] = [];
  map.forEach((node) => {
    if (node.parentId) {
      const parent = map.get(node.parentId);
      if (parent) parent.children!.push(node);
    } else {
      roots.push(node);
    }
  });
  return roots;
}

export default function Sidebar() {
  const [pages, setPages] = useState<PageNode[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  useEffect(() => {
    fetch("/api/pages")
      .then((r) => r.json())
      .then((data) => setPages(buildTree(data)));
  }, []);

  const allTags = Array.from(
    new Set(pages.flatMap((p) => p.tags))
  ).sort();

  return (
    <aside className="w-64 border-r h-screen overflow-y-auto p-4 bg-gray-50">
      <div className="mb-4">
        <h2 className="font-semibold mb-2">Tags</h2>
        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => {
            const active = selectedTags.includes(tag);
            return (
              <button
                key={tag}
                onClick={() =>
                  setSelectedTags((prev) =>
                    prev.includes(tag)
                      ? prev.filter((t) => t !== tag)
                      : [...prev, tag]
                  )
                }
                className={`px-2 py-1 rounded text-sm border ${
                  active ? "bg-blue-600 text-white" : "bg-white"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>
      <nav>
        {pages.map((node) => (
          <TreeNode key={node._id} node={node} selectedTags={selectedTags} />
        ))}
      </nav>
    </aside>
  );
}

function TreeNode({
  node,
  selectedTags,
}: {
  node: PageNode;
  selectedTags: string[];
}) {
  const visible =
    selectedTags.length === 0 || node.tags.some((t) => selectedTags.includes(t));
  const [open, setOpen] = useState(true);
  if (!visible) return null;
  return (
    <div className="ml-2">
      <div className="flex items-center gap-1">
        {node.children && node.children.length > 0 && (
          <button onClick={() => setOpen(!open)}>{open ? "-" : "+"}</button>
        )}
        <Link
          href={`/pages/${node._id}`}
          className="hover:underline text-sm"
        >
          {node.title}
        </Link>
      </div>
      {open &&
        node.children?.map((child) => (
          <TreeNode
            key={child._id}
            node={child}
            selectedTags={selectedTags}
          />
        ))}
    </div>
  );
}
