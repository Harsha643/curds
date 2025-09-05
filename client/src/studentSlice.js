import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:3000/students"; // backend

// Fetch all students
export const fetchStudents = createAsyncThunk("students/fetch", async () => {
  const res = await axios.get(API_URL);
  return res.data;
});

// Add a new student
export const addStudent = createAsyncThunk("students/add", async (student) => {
  const res = await axios.post(API_URL, student);
  return res.data;
});

// Update student
export const updateStudent = createAsyncThunk(
  "students/update",
  async ({ id, updatedData }) => {
    const res = await axios.put(`${API_URL}/${id}`, updatedData);
    return res.data;
  }
);

// Delete student
export const deleteStudent = createAsyncThunk("students/delete", async (id) => {
  await axios.delete(`${API_URL}/${id}`);
  return id;
});

const studentSlice = createSlice({
  name: "students",
  initialState: {
    list: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchStudents.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload;
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })

      // Add
      .addCase(addStudent.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })

      // Update
      .addCase(updateStudent.fulfilled, (state, action) => {
        const index = state.list.findIndex((s) => s._id === action.payload._id);
        if (index !== -1) {
          state.list[index] = action.payload;
        }
      })

      // Delete
      .addCase(deleteStudent.fulfilled, (state, action) => {
        state.list = state.list.filter((s) => s._id !== action.payload);
      });
  },
});

export default studentSlice.reducer;
