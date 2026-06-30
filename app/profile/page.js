export default function Profile() {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        
        <h1 className="text-4xl font-bold mb-8 text-center text-green-700">
          User Profile
        </h1>

        <div className="bg-white shadow-lg rounded-xl p-8">

          <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
            
            <div className="w-24 h-24 rounded-full bg-green-200 flex items-center justify-center text-5xl">
              👤
            </div>

            <div>
              <h2 className="text-2xl font-bold">
                Manya Maheshwari
              </h2>

              <p className="text-gray-600">
                manya@gmail.com
              </p>
            </div>

          </div>

          <div className="grid md:grid-cols-2 gap-6">

            <div className="border rounded-lg p-4">
              <h3 className="font-semibold text-green-700">
                District
              </h3>

              <p>Dehradun</p>
            </div>

            <div className="border rounded-lg p-4">
              <h3 className="font-semibold text-green-700">
                State
              </h3>

              <p>Uttarakhand</p>
            </div>

            <div className="border rounded-lg p-4">
              <h3 className="font-semibold text-green-700">
                Applications Submitted
              </h3>

              <p>5</p>
            </div>

            <div className="border rounded-lg p-4">
              <h3 className="font-semibold text-green-700">
                Schemes Approved
              </h3>

              <p>2</p>
            </div>

          </div>

          <div className="mt-8 text-center">
            <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition">
              Edit Profile
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}