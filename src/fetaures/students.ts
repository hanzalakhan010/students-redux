import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import { type PayloadAction } from "@reduxjs/toolkit";

interface Course {
    courseName: string, grade: string
}
export interface Student {
    id: number,
    name: string,
    age: number,
    major: string,
    courses: Course[]
}

const initialState: { students: Student[], loading: Boolean } = {
    students: [],
    loading: true

}


export const loadStudents = createAsyncThunk(
    'students/load',
    async (thunkAPI) => {
        try {
            let response = await fetch('http://localhost:4000/api/v1/students')
            let data = await response.json()
            return data.data.students ?? []
        }
        catch {
            thunkAPI.rejectWithValue('failed')
        }
    }
)
export const deleteStudent = createAsyncThunk(
    'students/delete',
    async (student_id, thunkAPI) => {
        try {
            let response = await fetch(`http://localhost:4000/api/v1/students/${student_id}`)
        }
        catch { }
    }
)



export const studentSlice = createSlice({
    name: 'students',
    initialState,
    reducers: {
    }, extraReducers: (builder) => {
        builder
            .addCase(loadStudents.pending, (state__,) => { state__.loading = true })
            .addCase(loadStudents.rejected, (state__) => { state__.loading = true })
            .addCase(loadStudents.fulfilled, (state__, action) => {
                state__.loading = false
                state__.students = action.payload
            })
    }
})
export const { } = studentSlice.actions
export default studentSlice.reducer