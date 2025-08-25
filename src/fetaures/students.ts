import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import { type PayloadAction } from "@reduxjs/toolkit";

interface Course {
  courseName: string;
  grade: string;
}
export interface Student {
  id: number;
  name: string;
  age: number;
  major: string;
  courses: Course[];
}

const initialState: {
  students: Student[];
  loading: Boolean;
  error: string | null;
} = {
  students: [],
  loading: true,
  error: null,
};

export const loadStudents = createAsyncThunk(
  "students/load",
  async (_, thunkAPI) => {
    try {
      let response = await fetch("http://localhost:4000/api/v1/students");
      let data = await response.json();
      return data.data.students ?? [];
    } catch {
      return thunkAPI.rejectWithValue("failed");
    }
  }
);

export const deleteStudent = createAsyncThunk(
  "students/delete",
  async (student_id: number, thunkAPI) => {
    try {
      if (!confirm("Are you sure you want to delete")) return;
      let response = await fetch(
        `http://localhost:4000/api/v1/students/${student_id}`,
        {
          method: "DELETE",
        }
      );
      if (response.ok) return student_id;
    } catch {
      return thunkAPI.rejectWithValue("falied to delete");
    }
  }
);

export const addStudent = createAsyncThunk(
  "students/add",
  async (student: Omit<Student,"id">, thunkAPI) => {
    try {
      let response = await fetch(`http://localhost:4000/api/v1/students`, {
        method: "POST",
        body: JSON.stringify(student),
        headers:{
          'Content-Type':"Application/json"
        }
      });
      let { data } = await response.json();
      if (response.ok) return data.newStudent as Student;
      throw new Error("Error adding student");
    } catch {
      return thunkAPI.rejectWithValue("failed to add student");
    }
  }
);

export const studentSlice = createSlice({
  name: "students",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder

      .addCase(loadStudents.fulfilled, (state__, action) => {
        state__.loading = false;
        state__.students = action.payload;
      })
      .addCase(deleteStudent.fulfilled, (state__, action) => {
        state__.students = state__.students.filter(
          (s) => s.id !== action.payload
        );
        state__.loading = false;
        state__.error = null;
      })
      .addCase(addStudent.fulfilled, (state__, action) => {
        state__.error = null;
        state__.loading = false;
        state__.students.push(action.payload);
      })
      .addMatcher(
        (action): action is any => action.type.endsWith("/pending"),
        (state__) => {
          state__.loading = true;
        }
      )
      .addMatcher(
        (action): action is any => action.type.endsWith("/rejected"),
        (state__, action) => {
          state__.loading = false;
          state__.error = action.payload as string;
        }
      );
  },
});
export const {} = studentSlice.actions;
export default studentSlice.reducer;
