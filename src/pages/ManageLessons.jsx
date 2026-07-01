import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
  addLesson,
  getLessons,
} from "../services/lessonService";

function ManageLessons() {


  const [lessonTitle, setLessonTitle] = useState("");
const [duration, setDuration] = useState("");
const [videoUrl, setVideoUrl] = useState("");

const [lessons, setLessons] = useState([]);

const { courseId } = useParams();

useEffect(() => {
  loadLessons();
}, []);

const loadLessons = async () => {
  const data = await getLessons(courseId);
  setLessons(data);
};

const handleAddLesson = async () => {
    console.log("Current State:", {
    lessonTitle,
    duration,
    videoUrl,
  });

  console.log({
  lessonTitle,
  duration,
  videoUrl,
});

if (!lessonTitle) {
  alert("Lesson title missing");
  return;
}

if (!duration) {
  alert("Duration missing");
  return;
}

if (!videoUrl) {
  alert("Video URL missing");
  return;
}

  await addLesson(courseId, {
    title: lessonTitle,
    duration,
    videoUrl,
    order: lessons.length + 1,
    isFree: false,
  });

  setLessonTitle("");
  setDuration("");
  setVideoUrl("");

  loadLessons();

  alert("Lesson Added");
};

  return (
    <div className="max-w-5xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-8">
        Manage Lessons
      </h1>

      <p className="text-gray-500 mb-6">
        Course ID: {courseId}
      </p>

      <div className="bg-white shadow-lg rounded-xl p-6">

        <input
  type="text"
  placeholder="Lesson Title"
  value={lessonTitle}
  onChange={(e) => setLessonTitle(e.target.value)}
  className="w-full border p-3 rounded mb-4"
/>

<input
  type="text"
  placeholder="Duration (Example: 15 Minutes)"
  value={duration}
  onChange={(e) => setDuration(e.target.value)}
  className="w-full border p-3 rounded mb-4"
/>

<input
  type="text"
  placeholder="YouTube Video URL"
  value={videoUrl}
  onChange={(e) => setVideoUrl(e.target.value)}
  className="w-full border p-3 rounded mb-4"
/>


        <button
  onClick={handleAddLesson}
  className="bg-black text-white px-6 py-3 rounded-lg"
>
  Add Lesson
</button>

      </div>

      <div className="mt-10">

  <h2 className="text-2xl font-bold mb-5">
    Lessons
  </h2>

  {lessons.map((lesson) => (

    <div
      key={lesson.id}
      className="bg-white shadow-lg rounded-xl p-5 mb-4"
    >
      <h3 className="font-bold">
        {lesson.title}
      </h3>

      <p>{lesson.duration}</p>

      <a
        href={lesson.videoUrl}
        target="_blank"
        rel="noreferrer"
        className="text-blue-500"
      >
        View Video
      </a>

    </div>

  ))}

</div>

    </div>
  );
}

export default ManageLessons;