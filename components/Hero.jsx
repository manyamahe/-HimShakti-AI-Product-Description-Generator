export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-green-50 via-white to-emerald-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-24 transition-colors duration-300">

      <div className="max-w-5xl mx-auto text-center px-4">

        <span className="inline-block bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
          🌾 AI-Powered Food Processing Solution
        </span>

        <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
          Create Better Product
          <span className="text-green-600 dark:text-green-400">
            {" "}Descriptions{" "}
          </span>
          with AI
        </h2>

        <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto">
          Generate engaging and professional product descriptions for
          millet snacks, pickles, spices, and other Himalayan food products
          in seconds.
        </p>

        <button className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:scale-105 transition-all duration-300">
          Try Generator
        </button>

      </div>

    </section>
  );
}