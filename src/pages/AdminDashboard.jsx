import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

import {
  getCourses,
  deleteFirestoreCourse,
  updateFirestoreCourse,
} from "../services/courseService";

import {
  addCourse,
  deleteCourse,
  updateCourse,
  setCourses,
} from "../redux/adminSlice";

import { db } from "../services/firebase";

import {
  collection,
  addDoc,
} from "firebase/firestore";


function AdminDashboard() {
  const dispatch = useDispatch();

  const { enrolledCourses } = useSelector(
    (state) => state.courses
  );

  const { courses } = useSelector(
    (state) => state.admin
  );

  const [title, setTitle] = useState("");
  const [category, setCategory] =
    useState("");

  const [instructor, setInstructor] =
    useState("");

  const [editingId, setEditingId] =
    useState(null);

    useEffect(() => {

  const fetchCourses = async () => {

    try {

      const firestoreCourses =
        await getCourses();

      dispatch(
        setCourses(
          firestoreCourses
        )
      );

    } catch (error) {

      console.error(error);

    }

  };

  fetchCourses();

}, [dispatch]);

  const handleAddCourse = async () => {
    if (
      !title ||
      !category ||
      !instructor
    ) {
      alert("Please fill all fields");
      return;
    }

    if (editingId) {

  const oldCourse = courses.find(
    (course) => course.id === editingId
  );

  const updatedCourse = {
    id: editingId,
    firestoreId:
      oldCourse.firestoreId,
    title,
    category,
    instructor,
    duration: "10 Hours",
    level: "Beginner",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    progress:
      oldCourse.progress || 0,
  };

  try {

    await updateFirestoreCourse(
      oldCourse.firestoreId,
      {
        title,
        category,
        instructor,
        duration: "10 Hours",
        level: "Beginner",
      }
    );

    dispatch(
      updateCourse(updatedCourse)
    );

    alert(
      "Course Updated Successfully"
    );

  } catch (error) {

    console.error(error);

    alert(
      "Update Failed"
    );

  }

  setEditingId(null);
}
else {
      try {
        const courseId = crypto.randomUUID(); // ya Date.now().toString()

const docRef = await addDoc(
  collection(db, "courses"),
  {
    id: courseId,
    title,
    category,
    instructor,
    duration: "10 Hours",
    level: "Beginner",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    progress: 0,
  }
);

        const newCourse = {
  id: courseId,
  firestoreId: docRef.id,
  title,
  category,
  instructor,
  duration: "10 Hours",
  level: "Beginner",
  image:
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
  progress: 0,
};

        dispatch(
          addCourse(
            newCourse
          )
        );

        alert(
          "Course Added & Saved to Firestore"
        );
      } catch (error) {
        console.error(error);

        alert(
          "Firestore Save Failed"
        );
      }
    }

    setTitle("");
    setCategory("");
    setInstructor("");
  };

  const handleEditCourse = (
    course
  ) => {
    setEditingId(course.id);

    setTitle(course.title);
    setCategory(
      course.category
    );
    setInstructor(
      course.instructor
    );
  };

  const handleDeleteCourse =
    async (
      id,
      firestoreId
    ) => {
      try {
        if (firestoreId) {
          await deleteFirestoreCourse(
            firestoreId
          );
        }

        dispatch(
          deleteCourse(id)
        );

        alert(
          "Course Deleted"
        );
      } catch (error) {
        console.error(error);

        alert(
          "Delete Failed"
        );
      }
    };

  return (
    <div>

      <h1 className="text-4xl font-bold mb-10">
        Admin Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-gray-500">
            Total Enrollments
          </h2>

          <p className="text-4xl font-bold mt-2">
            {
              enrolledCourses.length
            }
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-gray-500">
            Active Courses
          </h2>

          <p className="text-4xl font-bold mt-2">
            {courses.length}
          </p>
        </div>

      </div>

      <div className="mt-12 bg-white p-6 rounded-xl shadow-lg">

        <h2 className="text-2xl font-bold mb-6">
          {editingId
            ? "Edit Course"
            : "Add New Course"}
        </h2>

        <input
          type="text"
          placeholder="Course Title"
          value={title}
          onChange={(e) =>
            setTitle(
              e.target.value
            )
          }
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) =>
            setCategory(
              e.target.value
            )
          }
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="text"
          placeholder="Instructor"
          value={instructor}
          onChange={(e) =>
            setInstructor(
              e.target.value
            )
          }
          className="w-full border p-3 rounded mb-4"
        />

        <button
          onClick={
            handleAddCourse
          }
          className="bg-black text-white px-6 py-3 rounded-lg"
        >
          {editingId
            ? "Update Course"
            : "Add Course"}
        </button>

      </div>

      <div className="mt-12">

        <h2 className="text-2xl font-bold mb-6">
          Manage Courses
        </h2>

        <div className="space-y-4">

          {courses.map(
            (course) => (
              <div
                key={course.id}
                className="flex justify-between items-center bg-white shadow-lg p-4 rounded-lg"
              >
                <div>
                  <h3 className="font-bold text-lg">
                    {
                      course.title
                    }
                  </h3>

                  <p>
                    {
                      course.category
                    }
                  </p>

                  <p>
                    {
                      course.instructor
                    }
                  </p>
                </div>

                <div className="flex gap-2">

                  <button
                    onClick={() =>
                      handleEditCourse(
                        course
                      )
                    }
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      handleDeleteCourse(
                        course.id,
                        course.firestoreId
                      )
                    }
                    className="bg-red-500 text-white px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>

                  <Link
  to={`/admin/course/${course.firestoreId}/lessons`}
  className="bg-green-600 text-white px-4 py-2 rounded-lg"
>
  Lessons
</Link>

                </div>

              </div>
            )
          )}

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;