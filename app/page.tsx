"use client";

import { useState } from "react";
import { createPaste } from "@/lib/api";

export default function Home() {
  const [content, setContent] = useState("");
  const [expireMinutes, setExpireMinutes] = useState("");
  const [maxViews, setMaxViews] = useState("");
  const [link, setLink] = useState("");

  const handleSubmit = async () => {
    try {
      const data = await createPaste({
        content,
        expireMinutes: expireMinutes ? Number(expireMinutes) : undefined,
        maxViews: maxViews ? Number(maxViews) : undefined,
      });

      setLink(`${window.location.origin}/paste/${data.shortId}`);
      setContent("");
    } catch {
      alert("Failed to create paste");
    }
  };

  return (
    <main className="mx-auto mt-10 max-w-[700px] px-4">
      <h1 className="mb-4 text-2xl font-bold">📋 Mini Pastebin</h1>

      <textarea
        placeholder="Write something..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={10}
        className="w-full rounded-lg bg-zinc-900 p-3 text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-green-500 shadow-lg transition-all duration-300 hover:scale-[1.01]"
      />

      <div className="mt-3 flex gap-3">
        <input
          placeholder="Expire minutes"
          value={expireMinutes}
          onChange={(e) => setExpireMinutes(e.target.value)}
          className="w-full rounded-lg bg-zinc-900 p-2 text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-green-500 shadow-lg transition-all duration-300 hover:scale-[1.01]"
        />
        <input
          placeholder="Max views"
          value={maxViews}
          onChange={(e) => setMaxViews(e.target.value)}
          className="w-full rounded-lg bg-zinc-900 p-2 text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-green-500 shadow-lg transition-all duration-300 hover:scale-[1.01]"
        />
      </div>

      <button
        onClick={handleSubmit}
        className="mt-4 rounded-lg bg-green-600 px-5 py-2 font-medium text-black hover:bg-green-500 active:scale-95 shadow-lg transition-all duration-300 hover:scale-[1.01]"
      >
        Create Paste
      </button>

      {link && (
        <p className="mt-4 text-green-400">
          ✅ Share link:{" "}
          <a href={link} className="underline hover:text-green-300">
            {link}
          </a>
        </p>
      )}
    </main>
  );
}