import { Button, Input } from "@/components/ui";
export default function Signup() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center px-4">
      <div className="bg-white shadow-2xl rounded-2xl overflow-hidden max-w-5xl w-full grid md:grid-cols-2">

        {/* Left Section */}
        <div className="bg-green-600 text-white p-10 flex flex-col justify-center">
          <h1 className="text-4xl font-bold mb-4">
            🌾 HimShakti AI
          </h1>

          <p className="text-lg">
            Join HimShakti AI and discover government schemes,
            opportunities, and AI-powered recommendations designed
            to empower women entrepreneurs and self-help groups.
          </p>

          <div className="mt-8">
            <ul className="space-y-3">
              <li>✓ AI-Based Scheme Recommendations</li>
              <li>✓ Easy Registration Process</li>
              <li>✓ Track Applications Anytime</li>
              <li>✓ Personalized User Dashboard</li>
            </ul>
          </div>
        </div>

        {/* Right Section */}
        <div className="p-10">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">👩‍💼</div>

            <h2 className="text-3xl font-bold text-gray-800">
              Create Account
            </h2>

            <p className="text-gray-500 mt-2">
              Register to access HimShakti AI services
            </p>
          </div>

          <form className="space-y-5">

            <div>
              <label className="block mb-2 text-gray-700 font-medium">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block mb-2 text-gray-700 font-medium">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block mb-2 text-gray-700 font-medium">
                Password
              </label>

              <input
                type="password"
                placeholder="Create a password"
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block mb-2 text-gray-700 font-medium">
                Confirm Password
              </label>

              <input
                type="password"
                placeholder="Confirm your password"
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="flex items-start gap-2 text-sm">
              <input
                type="checkbox"
                className="mt-1"
              />
              <span className="text-gray-600">
                I agree to the Terms & Conditions and Privacy Policy
              </span>
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Create Account
            </button>

          </form>

          <p className="text-center mt-6 text-gray-600">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-green-600 font-semibold hover:underline"
            >
              Login
            </a>
          </p>
        </div>

      </div>
    </div>
  );
}