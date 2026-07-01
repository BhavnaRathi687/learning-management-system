import { db } from "./firebase";
import {
  doc,
  setDoc,
  getDocs,
  collection,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";


// ==============================
// COURSES
// ==============================

export const getCourses = async () => {
  const snapshot = await getDocs(collection(db, "courses"));

  return snapshot.docs.map((docItem) => ({
  id: docItem.id,
  ...docItem.data(),
}));
};


export const deleteFirestoreCourse = async (firestoreId) => {
  await deleteDoc(doc(db, "courses", firestoreId));
};


export const updateFirestoreCourse = async (
  firestoreId,
  updatedCourse
) => {
  const courseRef = doc(db, "courses", firestoreId);

  await updateDoc(courseRef, updatedCourse);
};


// ==============================
// USER ENROLLMENTS (FIXED SECTION)
// ==============================


// ✅ FIXED: NO DUPLICATES EVER
export const enrollCourseFirestore = async (userId, course) => {
  try {
    if (!course?.id) {
      throw new Error("Course ID missing");
    }

    await setDoc(
      doc(db, "users", userId, "enrollments", course.id),
      {
        ...course,
        progress: 0,
        enrolledAt: new Date().toISOString(),
      }
    );
  } catch (error) {
    console.error("Enroll Error:", error);
    throw error;
  }
};


// ✅ GET ENROLLMENTS (CLEAN)
export const getUserEnrollments = async (userId) => {
  const snapshot = await getDocs(
    collection(db, "users", userId, "enrollments")
  );

  return snapshot.docs.map((docItem) => ({
  id: docItem.id,
  ...docItem.data(),
}));
};


// ✅ REMOVE ENROLLMENT (FIXED)
export const removeEnrollmentFirestore = async (
  userId,
  firestoreId
) => {
  await deleteDoc(
    doc(db, "users", userId, "enrollments", firestoreId)
  );
};