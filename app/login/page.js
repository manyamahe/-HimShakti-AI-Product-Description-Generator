import { Button, Input } from "@/components/ui";
export default function Login() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center px-4">
      <div className="bg-white shadow-2xl rounded-2xl overflow-hidden max-w-4xl w-full grid md:grid-cols-2">

        {/* Left Side */}
        <div className="bg-green-600 text-white p-10 flex flex-col justify-center">
          <h1 className="text-4xl font-bold mb-4">
            🌾 HimShakti AI
          </h1>

          <p className="text-lg">
            Empowering women through AI-driven scheme recommendations and digital support.
          </p>

          <div className="mt-8">
            <ul className="space-y-3">
              <li>✓ Personalized Recommendations</li>
              <li>✓ Easy Application Tracking</li>
              <li>✓ AI-Powered Assistance</li>
            </ul>
          </div>
        </div>

        {/* Right Side */}
        <div className="p-10">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">👩</div>

            <h2 className="text-3xl font-bold text-gray-800">
              Welcome Back
            </h2>

            <p className="text-gray-500 mt-2">
              Login to continue using HimShakti AI
            </p>
          </div>

          <form className="space-y-5">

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
                placeholder="Enter your password"
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="flex justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Remember Me
              </label>

              <a
                href="#"
                className="text-green-600 hover:underline"
              >
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Login
            </button>

          </form>

          <p className="text-center mt-6 text-gray-600">
            Don't have an account?{" "}
            <a
              href="/signup"
              className="text-green-600 font-semibold hover:underline"
            >
              Sign Up
            </a>
          </p>
        </div>

      </div>
    </div>
  );
}