import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { auth } from "../services/firebase";
import { onAuthStateChanged } from "firebase/auth";     

function Home() {
    const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);
  
  return (
    <>

      <div className="max-w-7xl mx-auto px-6 py-4">
    <h2 className="text-lg font-semibold">
      Welcome, {user ? user.email : "Guest User"}
    </h2>
  </div>


      <section className="min-h-[80vh] flex items-center justify-center px-6">

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>
            <h1 className="text-5xl font-bold leading-tight">
              Learn New Skills
              <br />
              Anytime, Anywhere
            </h1>

            <p className="text-gray-600 mt-6 text-lg">
              Join thousands of students learning web development,
              programming, and technology courses.
            </p>

            <div className="flex gap-4 mt-8">
              <Link
                to="/courses"
                className="bg-black text-white px-6 py-3 rounded-lg"
              >
                Explore Courses
              </Link>

              <Link
                to="/signup"
                className="border px-6 py-3 rounded-lg"
              >
                Get Started
              </Link>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
              alt="Learning"
              className="rounded-xl shadow-lg"
            />
          </div>

        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">

         <h2 className="text-4xl font-bold text-center">Featured Courses</h2>
         <div className="grid md:grid-cols-3 gap-8 mt-12">

             <div className="shadow-lg rounded-xl p-6">
               <h3 className="text-xl font-bold">React Development</h3>
               <p className="mt-3 text-gray-600">Learn React from beginner to advanced.</p>
             </div>

             <div className="shadow-lg rounded-xl p-6">
                <h3 className="text-xl font-bold">JavaScript Mastery</h3>
                <p className="mt-3 text-gray-600">Modern JavaScript concepts and projects.</p>
             </div>

             <div className="shadow-lg rounded-xl p-6">
                <h3 className="text-xl font-bold">Full Stack Development</h3>
                <p className="mt-3 text-gray-600">Build complete web applications.</p>
             </div>

         </div>
      </section>
    </>
  );
}

export default Home;