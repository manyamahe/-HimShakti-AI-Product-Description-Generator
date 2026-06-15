import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <main className="max-w-6xl mx-auto px-4 py-12">

        <h2 className="text-3xl font-bold text-center mb-8">
          Core Features
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <FeatureCard
            title="Tone Selection"
            description="Choose premium, traditional or health-focused style."
          />

          <FeatureCard
            title="Fast AI Copy"
            description="Generate descriptions from product details."
          />

          <FeatureCard
            title="Edit and Reuse"
            description="Modify generated descriptions before publishing."
          />

        </div>

      </main>

      <Footer />
    </>
  );
}