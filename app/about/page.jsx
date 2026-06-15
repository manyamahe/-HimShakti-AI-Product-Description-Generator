import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="max-w-5xl mx-auto py-20 px-4">

        <h1 className="text-4xl font-bold mb-4">
          About Project
        </h1>

        <p>
          HimShakti AI helps generate product descriptions using AI.
        </p>

      </main>

      <Footer />
    </>
  );
}
// About page with Navbar and Footer components. Styled with Tailwind CSS.