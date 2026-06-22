import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white/90 backdrop-blur-md shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-3xl font-extrabold text-green-600">
          🌾 HimShakti AI
        </h1>

        <div className="flex gap-6 font-medium">
          <Link
            href="/"
            className="text-gray-700 hover:text-green-600 transition-colors duration-200"
          >
            Home
          </Link>

          <Link
            href="/about"
            className="text-gray-700 hover:text-green-600 transition-colors duration-200"
          >
            About
          </Link>

          <Link
            href="/generator"
            className="text-gray-700 hover:text-green-600 transition-colors duration-200"
          >
            Generator
          </Link>

          <Link
            href="/dashboard"
            className="text-gray-700 hover:text-green-600 transition-colors duration-200"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </nav>
  );
}