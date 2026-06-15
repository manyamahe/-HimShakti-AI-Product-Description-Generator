import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function DashboardPage() {
  return (
    <>
      <Navbar />

      <main className="max-w-5xl mx-auto py-20 px-4">

        <h1 className="text-4xl font-bold mb-4">
          Dashboard
        </h1>

        <p>
          Saved descriptions will appear here.
        </p>

      </main>

      <Footer />
    </>
  );
}