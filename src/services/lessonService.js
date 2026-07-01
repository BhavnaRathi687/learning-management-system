import { db } from "./firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

// Add Lesson
export const addLesson = async (courseId, lesson) => {
  const docRef = await addDoc(
    collection(db, "courses", courseId, "lessons"),
    lesson
  );

  return docRef.id;
};

// Get Lessons
export const getLessons = async (courseId) => {
  const snapshot = await getDocs(
    collection(db, "courses", courseId, "lessons")
  );

  return snapshot.docs.map((docItem) => ({
    id: docItem.id,
    ...docItem.data(),
  }));
};

// Delete Lesson
export const deleteLesson = async (courseId, lessonId) => {
  await deleteDoc(
    doc(db, "courses", courseId, "lessons", lessonId)
  );
};

// Update Lesson
export const updateLesson = async (
  courseId,
  lessonId,
  updatedLesson
) => {
  await updateDoc(
    doc(db, "courses", courseId, "lessons", lessonId),
    updatedLesson
  );
};