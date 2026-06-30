"use client";

import Link from "next/link";
import { useTheme } from "./ThemeContext";

export default function Navbar() {
  const { darkMode, setDarkMode } = useTheme();

  return (
    <nav
      className={`backdrop-blur-md shadow-sm border-b sticky top-0 z-50 transition-all duration-300 ${
        darkMode
          ? "bg-gray-900 text-white border-gray-700"
          : "bg-white/90 text-black border-gray-200"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-3xl font-extrabold text-green-600">
          🌾 HimShakti AI
        </h1>

        <div className="flex gap-6 items-center font-medium">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/generator">Generator</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/login">Login</Link>
          <Link href="/signup">Signup</Link>
          <Link href="/profile">Profile</Link>
          <Link href="/contact">Contact</Link>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
          >
            {darkMode ? "☀ Light" : "🌙 Dark"}
          </button>
        </div>
      </div>
    </nav>
  );
}