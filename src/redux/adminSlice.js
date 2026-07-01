import { createSlice } from "@reduxjs/toolkit";

const savedAdminCourses =
  JSON.parse(
    localStorage.getItem("adminCourses")
  ) || [
    {
      id: 1,
      title: "React Development",
      category: "Frontend",
      instructor: "John Doe",
      duration: "20 Hours",
      level: "Beginner",
      image:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
    },
    {
      id: 2,
      title: "JavaScript Mastery",
      category: "Frontend",
      instructor: "Jane Smith",
      duration: "15 Hours",
      level: "Intermediate",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
    },
  ];

const initialState = {
  courses: savedAdminCourses,
};

const adminSlice = createSlice({
  name: "admin",
  initialState,

  reducers: {
    addCourse: (state, action) => {
      state.courses.push(action.payload);

      localStorage.setItem(
        "adminCourses",
        JSON.stringify(state.courses)
      );
    },

    deleteCourse: (state, action) => {
      state.courses = state.courses.filter(
        (course) =>
          course.id !== action.payload
      );

      localStorage.setItem(
        "adminCourses",
        JSON.stringify(state.courses)
      );
    },

    updateCourse: (state, action) => {
  const updatedCourse = action.payload;

  const index = state.courses.findIndex(
    (course) => course.id === updatedCourse.id
  );

  if (index !== -1) {
    state.courses[index] = updatedCourse;

    localStorage.setItem(
      "adminCourses",
      JSON.stringify(state.courses)
    );
  }
},

setCourses: (state, action) => {
  state.courses = action.payload;

  localStorage.setItem(
    "adminCourses",
    JSON.stringify(state.courses)
  );
},
  },
});

export const {
  addCourse,
  deleteCourse,
  updateCourse,
  setCourses,
} = adminSlice.actions;

export default adminSlice.reducer;