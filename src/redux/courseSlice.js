import { createSlice } from "@reduxjs/toolkit";

const savedCourses =
  JSON.parse(
    localStorage.getItem("enrolledCourses")
  ) || [];

const initialState = {
  enrolledCourses: savedCourses,
};

const courseSlice = createSlice({
  name: "courses",

  initialState,

  reducers: {
    enrollCourse: (state, action) => {
      const exists =
        state.enrolledCourses.find(
          (course) =>
            course.id === action.payload.id
        );

      if (!exists) {
        state.enrolledCourses.push(
          action.payload
        );

        localStorage.setItem(
          "enrolledCourses",
          JSON.stringify(
            state.enrolledCourses
          )
        );
      }
    },

    removeCourse: (state, action) => {
      state.enrolledCourses =
        state.enrolledCourses.filter(
          (course) =>
            course.id !== action.payload
        );

      localStorage.setItem(
        "enrolledCourses",
        JSON.stringify(
          state.enrolledCourses
        )
      );
    },

    updateProgress: (state, action) => {
      const { id } = action.payload;

      const course =
        state.enrolledCourses.find(
          (c) => c.id === id
        );

      if (course) {
        if (!course.progress) {
          course.progress = 0;
        }

        if (course.progress < 100) {
          course.progress += 10;
        }

        localStorage.setItem(
          "enrolledCourses",
          JSON.stringify(
            state.enrolledCourses
          )
        );
      }
    },

    setEnrolledCourses: (state, action) => {
      state.enrolledCourses =
        action.payload;

      localStorage.setItem(
        "enrolledCourses",
        JSON.stringify(action.payload)
      );
    },
  },
});

export const {
  enrollCourse,
  removeCourse,
  updateProgress,
  setEnrolledCourses,
} = courseSlice.actions;

export default courseSlice.reducer;