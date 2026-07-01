import { useState, useEffect } from "react";
import CourseCard from "../components/CourseCard";
import { getCourses } from "../services/courseService";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] =
    useState(true);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [category, setCategory] =
    useState("All");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data =
          await getCourses();

        setCourses(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const filteredCourses =
    courses.filter((course) => {

      const matchesSearch =
        course.title
          ?.toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          );

      const matchesCategory =
        category === "All"
          ? true
          : course.category ===
            category;

      return (
        matchesSearch &&
        matchesCategory
      );
    });

  if (loading) {
    return (
      <h2 className="text-center text-2xl mt-10">
        Loading Courses...
      </h2>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">

      <h1 className="text-4xl font-bold text-center mb-8">
        All Courses
      </h1>

      <input
        type="text"
        placeholder="Search Courses..."
        value={searchTerm}
        onChange={(e) =>
          setSearchTerm(
            e.target.value
          )
        }
        className="w-full border p-3 rounded-lg mb-6"
      />

      <div className="flex flex-wrap gap-4 mb-8">

        <button
          onClick={() =>
            setCategory("All")
          }
          className="border px-4 py-2 rounded-lg"
        >
          All
        </button>

        <button
          onClick={() =>
            setCategory(
              "Frontend"
            )
          }
          className="border px-4 py-2 rounded-lg"
        >
          Frontend
        </button>

        <button
          onClick={() =>
            setCategory(
              "Backend"
            )
          }
          className="border px-4 py-2 rounded-lg"
        >
          Backend
        </button>

        <button
          onClick={() =>
            setCategory(
              "Full Stack"
            )
          }
          className="border px-4 py-2 rounded-lg"
        >
          Full Stack
        </button>

      </div>

      {filteredCourses.length ===
      0 ? (
        <h2 className="text-center text-xl">
          No courses found
        </h2>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">

          {filteredCourses.map(
            (course) => (
              <CourseCard
                key={
                  course.firestoreId
                }
                course={course}
              />
            )
          )}

        </div>
      )}

    </div>
  );
}

export default Courses;