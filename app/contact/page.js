import { Button, Input } from "@/components/ui";
export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-8">

        <h1 className="text-4xl font-bold text-center text-green-600 mb-4">
          Contact Us
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Have questions or need support? Get in touch with us.
        </p>

        <form className="space-y-4">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full border rounded-lg p-3"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full border rounded-lg p-3"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full border rounded-lg p-3"
          ></textarea>

          <button
            type="submit"
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
          >
            Send Message
          </button>

        </form>

      </div>
    </div>
  );
}