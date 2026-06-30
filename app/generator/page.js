// "use client";

// import { useState } from "react";
// import Navbar from "../../components/Navbar";
// import Footer from "../../components/Footer";
// import { Button, Input } from "../../components/ui";

// export default function GeneratorPage() {
//   const [occupation, setOccupation] = useState("");
//   const [district, setDistrict] = useState("");
//   const [age, setAge] = useState("");

//   const [recommendation, setRecommendation] = useState("");  
//   return (
//     <>
//       <Navbar />

//       <main className="max-w-5xl mx-auto py-20 px-4">
//         <h1 className="text-4xl font-bold mb-4">
//           AI Scheme Recommendation Generator
//         </h1>

//         <p className="text-gray-600 mb-8">
//           Enter your details to get AI-powered scheme recommendations.
//         </p>

//         <div className="bg-white shadow-lg rounded-xl p-8 space-y-4">

//           <Input
//             placeholder="Enter your occupation"
//           />

//           <Input
//             placeholder="Enter your district"
//           />

//           <Input
//             placeholder="Enter your age"
//           />

//           <Button>
//             Generate Recommendation
//           </Button>

//         </div>

//         <div className="mt-8 bg-green-50 border border-green-200 rounded-xl p-6">
//           <h2 className="text-2xl font-semibold mb-2">
//             Recommended Scheme
//           </h2>

//           <p>
//             Your AI-generated recommendation will appear here.
//           </p>
//         </div>
//       </main>

//       <Footer />
//     </>
//   );
// }
// "use client";

// import { useState } from "react";
// import Navbar from "../../components/Navbar";
// import Footer from "../../components/Footer";
// import { Button, Input } from "../../components/ui";

// export default function GeneratorPage() {

//   const [occupation, setOccupation] = useState("");
//   const [district, setDistrict] = useState("");
//   const [age, setAge] = useState("");

//   const [recommendation, setRecommendation] = useState("");

//   const generateRecommendation = async () => {
 
//   console.log("Button Clicked");

//   try {
//     const response = await fetch(
//       "http://localhost:5000/api/schemes/recommendation",
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           occupation,
//           district,
//           age,
//         }),
//       }
//     );

//     console.log("Status:", response.status);

//     const data = await response.json();

//     console.log("Data:", data);

//     setRecommendation(data.scheme);

//   } catch (err) {
//     console.error(err);
//     setRecommendation("Backend connection failed");
//   }
// };
//   return (
//     <>
//       <Navbar />

//       <main className="max-w-5xl mx-auto py-20 px-4">

//         <h1 className="text-4xl font-bold mb-4">
//           AI Scheme Recommendation Generator
//         </h1>

//         <p className="text-gray-600 mb-8">
//           Enter your details to get AI-powered scheme recommendations.
//         </p>

//         <div className="bg-white shadow-lg rounded-xl p-8 space-y-4">

//           <Input
//             placeholder="Enter your occupation"
//             value={occupation}
//             onChange={(e) => setOccupation(e.target.value)}
//           />

//           <Input
//             placeholder="Enter your district"
//             value={district}
//             onChange={(e) => setDistrict(e.target.value)}
//           />

//           <Input
//             placeholder="Enter your age"
//             value={age}
//             onChange={(e) => setAge(e.target.value)}
//           />

//           <Button onClick={generateRecommendation}>
//             Generate Recommendation
//           </Button>

//         </div>

//         <div className="mt-8 bg-green-50 border border-green-200 rounded-xl p-6">

//           <h2 className="text-2xl font-semibold mb-2">
//             Recommended Scheme
//           </h2>

//           <p className="font-semibold text-green-700">
//             {recommendation || "Your AI-generated recommendation will appear here."}
//           </p>

//         </div>

//       </main>

//       <Footer />

//     </>
//   );
// }

"use client";

import { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Button, Input } from "../../components/ui";

export default function GeneratorPage() {

  const [occupation, setOccupation] = useState("");
  const [district, setDistrict] = useState("");
  const [age, setAge] = useState("");

  const [recommendation, setRecommendation] = useState("");
  const [loading, setLoading] = useState(false);

  const generateRecommendation = async () => {

    setLoading(true);

    try {

      const response = await fetch(
        "http://localhost:5000/api/schemes/recommendation",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            occupation,
            district,
            age
          })
        }
      );

      const data = await response.json();

      if (response.ok) {
        setRecommendation(data.scheme);
      } else {
        setRecommendation(data.message || "No recommendation found.");
      }

    } catch (error) {

      console.error(error);

      setRecommendation("Backend connection failed.");

    } finally {

      setLoading(false);

    }

  };

  return (

    <>

      <Navbar />

      <main className="max-w-5xl mx-auto py-20 px-4">

        <h1 className="text-4xl font-bold mb-4">
          AI Scheme Recommendation Generator
        </h1>

        <p className="text-gray-600 mb-8">
          Enter your details to get AI-powered scheme recommendations.
        </p>

        <div className="bg-white shadow-lg rounded-xl p-8 space-y-4">

          <Input
            placeholder="Enter your occupation"
            value={occupation}
            onChange={(e) => setOccupation(e.target.value)}
          />

          <Input
            placeholder="Enter your district"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
          />

          <Input
            placeholder="Enter your age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />

          <Button onClick={generateRecommendation}>

            {loading ? "Generating..." : "Generate Recommendation"}

          </Button>

        </div>
                <div className="mt-8 bg-green-50 border border-green-200 rounded-xl p-6">

          <h2 className="text-2xl font-semibold mb-2">
            Recommended Scheme
          </h2>

          <p className="font-semibold text-green-700 text-lg">

            {recommendation
              ? recommendation
              : "Your AI-generated recommendation will appear here."}

          </p>

        </div>

      </main>

      <Footer />

    </>

  );

}