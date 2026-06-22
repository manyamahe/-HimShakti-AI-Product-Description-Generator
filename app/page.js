import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <main className="max-w-6xl mx-auto px-4 py-16">

        <h2 className="text-4xl font-bold text-center text-green-700 mb-4">
          Core Features
        </h2>

        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          A smart AI-powered solution designed to help food processing
          businesses create engaging and professional product descriptions.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          <FeatureCard
            title="🤖 AI Content Generation"
            description="Generate professional product descriptions instantly using AI."
          />

          <FeatureCard
            title="🛒 E-Commerce Ready"
            description="Optimized descriptions for Amazon, Flipkart and online marketplaces."
          />

          <FeatureCard
            title="🌾 Himalayan Food Products"
            description="Designed specifically for millet snacks, pickles and traditional foods."
          />

        </div>

      </main>

      <Footer />
    </>
  );
}