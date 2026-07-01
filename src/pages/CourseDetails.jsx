import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { enrollCourse } from "../redux/courseSlice";

function CourseDetails() {

  const { id } = useParams();

const { courses } = useSelector(
  (state) => state.admin
);

const course = courses.find(
  (c) => c.id === Number(id)
);

  if (!course) {
    return (
      <h1 className="text-center text-2xl mt-10">
        Course Not Found
      </h1>
    );
  }
  const dispatch = useDispatch();
  const handleEnroll = () => {

  dispatch(
  enrollCourse({
    ...course,
    progress: 0,
  })
);

  alert(
    "Course Enrolled Successfully"
  );
};

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">

      <h1 className="text-4xl font-bold">
        {course.title}
      </h1>

      <p className="mt-4 text-lg">
        Instructor: {course.instructor}
      </p>

      <p className="mt-2">
        Duration: {course.duration}
      </p>

      <p className="mt-2">
        Level: {course.level}
      </p>

      <p className="mt-6 text-gray-600">
        {course.description}
      </p>

      <button
  onClick={handleEnroll}
  className="mt-8 bg-black text-white px-6 py-3 rounded-lg"
>
  Enroll Now
</button>

    </div>
  );
}

export default CourseDetails;