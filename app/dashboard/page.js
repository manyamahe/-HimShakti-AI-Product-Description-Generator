"use client";

import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function DashboardPage() {

  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    fetchProfiles();

  }, []);

  const fetchProfiles = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/api/profile"
      );

      const data = await response.json();

      if (response.ok) {

        setProfiles(data);

      }

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };

  return (

    <>

      <Navbar />

      <main className="max-w-6xl mx-auto py-20 px-4">

        <h1 className="text-4xl font-bold mb-8">
          User Dashboard
        </h1>

        {
          loading ?

          (

            <p className="text-lg">
              Loading...
            </p>

          )

          :

          (

            <div className="grid md:grid-cols-2 gap-6">

                         {
                profiles.length > 0 ?

                (

                  profiles.map((profile) => (

                    <div
                      key={profile.id}
                      className="bg-white shadow-lg rounded-xl p-6 border"
                    >

                      <h2 className="text-2xl font-bold mb-4">
                        {profile.name}
                      </h2>

                      <p className="mb-2">
                        <strong>Occupation:</strong> {profile.occupation}
                      </p>

                      <p className="mb-2">
                        <strong>District:</strong> {profile.district}
                      </p>

                      <p className="mb-2">
                        <strong>Age:</strong> {profile.age}
                      </p>

                    </div>

                  ))

                )

                :

                (

                  <div className="bg-yellow-100 p-6 rounded-lg">

                    No profiles found.

                  </div>

                )
              }

            </div>

          )

        }

      </main>

      <Footer />

    </>

  );

}