"use client";

import { useState } from "react";

export default function Home() {
  const [caption, setCaption] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-purple-200 flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold mb-6">🎨 Comic Card with Picture</h1>

      {/* Comic Box */}
      <div className="w-96 h-[500px] bg-white shadow-xl border-4 border-black rounded-lg flex flex-col items-center justify-center relative overflow-hidden">
        {/* Default picture */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/profile.jpg"
          alt="comic"
          className="w-full h-full object-cover rounded"
        />

        {/* Caption bubble */}
        {caption && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-yellow-200 border-2 border-black px-4 py-2 rounded-full shadow text-black font-bold">
            {caption}
          </div>
        )}
      </div>

      {/* Caption input */}
      <input
        type="text"
        placeholder="Write your comic caption..."
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        className="px-3 py-2 border rounded mt-6 w-80 text-center"
      />
    </div>
  );
}
