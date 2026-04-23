"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function Home() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isDark = resolvedTheme === "dark";

  return (
    <div
      className={`flex min-h-screen flex-col items-center justify-center font-sans ${
        isDark ? "bg-black text-white" : "bg-gray-50 text-black"
      }`}
    >
      <main
        className={`flex w-full max-w-3xl flex-col items-center justify-between rounded-3xl border px-16 py-20 shadow-lg sm:items-start ${
          isDark
            ? "border-gray-800 bg-zinc-900 text-white"
            : "border-gray-200 bg-white text-black"
        }`}
      >
        Content
      </main>
    </div>
  );
}