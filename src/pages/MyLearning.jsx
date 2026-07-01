import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";

import {
  removeCourse,
  updateProgress,
  setEnrolledCourses,
} from "../redux/courseSlice";

import {
  getUserEnrollments,
  removeEnrollmentFirestore,
} from "../services/courseService";

function MyLearning() {
  const dispatch = useDispatch();

  const { user } = useSelector(
    (state) => state.auth
  );

  const { enrolledCourses } = useSelector(
    (state) => state.courses
  );

  const { courses } = useSelector(
    (state) => state.admin
  );

  useEffect(() => {
    const loadEnrollments = async () => {
      if (!user) return;

      try {
        const data = await getUserEnrollments(
          user.uid
        );

        dispatch(setEnrolledCourses(data));
      } catch (error) {
        console.error(error);
      }
    };

    loadEnrollments();
  }, [user, dispatch]);

  const handleRemove = async (course) => {
    try {
      if (
        user &&
        course.firestoreId
      ) {
        await removeEnrollmentFirestore(
          user.uid,
          course.firestoreId
        );
      }

      dispatch(removeCourse(course.id));

      alert("Course Removed Successfully");
    } catch (error) {
      console.error(error);
      alert("Failed to Remove Course");
    }
  };

  const handleProgress = (id) => {
    dispatch(updateProgress({ id }));
  };

  const validEnrolledCourses =
    enrolledCourses.filter((enrolled) =>
      courses.some(
        (course) =>
          course.id === enrolled.id
      )
    );

  return (
    <div className="container mx-auto px-6 py-10">

      <h1 className="text-4xl font-bold mb-8">
        My Learning
      </h1>

      {/* Stats */}

      <div className="grid md:grid-cols-2 gap-6 mb-10">

        <div className="bg-white shadow-lg p-6 rounded-xl">
          <h2 className="text-gray-500">
            Total Enrolled Courses
          </h2>

          <p className="text-4xl font-bold mt-2">
            {validEnrolledCourses.length}
          </p>
        </div>

        <div className="bg-white shadow-lg p-6 rounded-xl">
          <h2 className="text-gray-500">
            Learning Progress
          </h2>

          <p className="text-4xl font-bold mt-2">
            {validEnrolledCourses.length
              ? 35
              : 0}
            %
          </p>
        </div>

      </div>

      {validEnrolledCourses.length === 0 ? (
        <h2 className="text-xl">
          No Courses Enrolled Yet
        </h2>
      ) : (
        <div className="grid md:grid-cols-2 gap-8">

          {validEnrolledCourses.map(
            (course) => (
              <div
                key={course.id}
                className="bg-white shadow-lg rounded-xl overflow-hidden"
              >

                <img
                  src={course.image}
                  alt={course.title}
                  className="h-48 w-full object-cover"
                />

                <div className="p-6">

                  <h2 className="text-2xl font-bold">
                    {course.title}
                  </h2>

                  <p className="mt-2 text-gray-600">
                    {course.instructor}
                  </p>

                  {/* Progress */}

                  <div className="mt-5">

                    <div className="flex justify-between mb-2">
                      <span>
                        Progress
                      </span>

                      <span>
                        {course.progress || 0}%
                      </span>
                    </div>

                    <div className="w-full bg-gray-200 rounded-full h-3">

                      <div
                        className="bg-green-500 h-3 rounded-full"
                        style={{
                          width: `${course.progress || 0}%`,
                        }}
                      />

                    </div>

                  </div>

                  <div className="flex gap-3 mt-6 flex-wrap">

                    <Link
  to={`/learning/${course.firestoreId}`}
  className="bg-black text-white px-4 py-2 rounded-lg"
>
  Continue Learning
</Link>

                    <button
                      onClick={() =>
                        handleRemove(
                          course
                        )
                      }
                      className="bg-red-500 text-white px-4 py-2 rounded-lg"
                    >
                      Remove
                    </button>

                    {(course.progress || 0) >=
                      100 && (
                      <Link
                        to={`/certificate/${course.id}`}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg"
                      >
                        Download Certificate
                      </Link>
                    )}

                  </div>

                </div>

              </div>
            )
          )}

        </div>
      )}

    </div>
  );
}

export default MyLearning;