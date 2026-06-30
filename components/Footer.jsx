export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t dark:border-gray-700 py-10 mt-16 transition-colors duration-300">

      <div className="max-w-6xl mx-auto px-4 text-center">

        <h3 className="text-2xl font-bold text-green-600 dark:text-green-400 mb-3">
          🌾 HimShakti AI
        </h3>

        <p className="text-gray-600 dark:text-gray-300 mb-4">
          AI-powered product description generation for food processing businesses.
        </p>

        <div className="flex justify-center gap-6 mb-4 text-sm text-gray-600 dark:text-gray-300">
          <span>Home</span>
          <span>About</span>
          <span>Generator</span>
          <span>Dashboard</span>
        </div>

        <p className="text-gray-500 dark:text-gray-400 text-sm">
          © 2026 HimShakti AI Generator | SIP 2026 Project
        </p>

      </div>

    </footer>
  );
}