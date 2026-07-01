import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { enrollCourse } from "../redux/courseSlice";
import { enrollCourseFirestore } from "../services/courseService";

function CourseCard({ course }) {
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);
  const { enrolledCourses } = useSelector((state) => state.courses);

  const isEnrolled = enrolledCourses.some(
    (item) => item.id === course.id
  );

  const handleEnroll = async () => {
    if (!user) {
      alert("Please login first.");
      return;
    }

    if (isEnrolled) {
      alert("Already Enrolled");
      return;
    }

    try {
      const courseData = {
        ...course,
        progress: 0,
      };

      // ✅ 1. Firestore save (single source of truth)
      await enrollCourseFirestore(user.uid, courseData);

      // ✅ 2. Redux update (UI instant update)
      dispatch(enrollCourse(courseData));

      alert("Course Enrolled Successfully");
    } catch (error) {
      console.error("Enroll Error:", error);
      alert("Enrollment Failed");
    }
  };
  console.log("Current Course:", course);

  return (
    <div className="bg-white shadow-md rounded-xl overflow-hidden">

      <img
        src={course.image}
        alt={course.title}
        className="h-48 w-full object-cover"
      />

      <div className="p-6">

        <span className="text-sm bg-gray-200 px-3 py-1 rounded-full">
          {course.category}
        </span>

        <h2 className="text-2xl font-bold mt-3">
          {course.title}
        </h2>

        <p className="mt-2 text-gray-600">
          Instructor: {course.instructor}
        </p>

        <p className="text-gray-600">
          Duration: {course.duration}
        </p>

        <p className="text-gray-600">
          Level: {course.level}
        </p>

        <div className="flex gap-3 mt-5">

          <Link
            to={`/courses/${course.id}`}
            className="bg-black text-white px-5 py-2 rounded-lg"
          >
            View Course
          </Link>

          <button
            onClick={handleEnroll}
            disabled={isEnrolled}
            className={`px-5 py-2 rounded-lg text-white transition ${
              isEnrolled
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {isEnrolled ? "Enrolled" : "Enroll"}
          </button>

        </div>

      </div>
    </div>
  );
}

export default CourseCard;