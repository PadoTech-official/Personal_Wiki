"use client";

import dynamic from "next/dynamic";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

// Dynamically import to avoid SSR issues
const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });

export default function EditorPage() {
  const [value, setValue] = useState<string | undefined>("# New Page\n\nStart writing...");
  const router = useRouter();
  const [tags, setTags] = useState<string>("");
  const { data: session } = useSession();

  // autosave draft every 2s
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!value) return;
      localStorage.setItem("draft", value);
    }, 2000);

    return () => clearTimeout(timeout);
  }, [value]);

  async function handleSave() {
    if (!session?.user?.id) {
      alert("Login required");
      return;
    }
    const res = await fetch("/api/pages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Untitled",
        slug: Date.now().toString(),
        content: value,
        createdBy: session.user.id,
        tags: tags.split(',').map(t=>t.trim()).filter(Boolean),
      }),
    });
    if (res.ok) {
      const page = await res.json();
      router.push(`/pages/${page._id}`);
    } else {
      alert("Save failed");
    }
  }

  return (
    <main className="p-4">
      <div className="mb-4 flex justify-between items-center">
        <input
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="comma-separated tags"
          className="border px-2 py-1 mr-4 flex-1"
        />
        <h1 className="text-2xl font-bold">Markdown Editor</h1>
        <button
          onClick={handleSave}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save
        </button>
      </div>
      <MDEditor value={value} onChange={setValue} height={600} />
    </main>
  );
}
