import { createSlice } from "@reduxjs/toolkit";
import {
  fetchThreads,
  fetchThreadById,
  deleteThread,
  createThread,
} from "../asyncThunk/threadThunk";

const threadSlice = createSlice({
  name: "thread",
  initialState: {
    threads: [],
    currentThread: null,
    loading: {
      fetchThreads: false,
      fetchThreadById: false,
      deleteThread: false,
      createThread: false,
    },
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    // use matchers to handle async thunks (if needed)

    // FETCH THREADS
    builder
      .addCase(fetchThreads.pending, (state) => {
        state.loading.fetchThreads = true;
        state.error = null;
      })
      .addCase(fetchThreads.fulfilled, (state, action) => {
        state.loading.fetchThreads = false;
        state.threads = action.payload;
      })
      .addCase(fetchThreads.rejected, (state, action) => {
        state.loading.fetchThreads = false;
        state.error = action.payload || action.error.message;
      });

    // FETCH THREAD BY ID
    builder
      .addCase(fetchThreadById.pending, (state) => {
        state.loading.fetchThreadById = true;
        state.error = null;
      })
      .addCase(fetchThreadById.fulfilled, (state, action) => {
        state.loading.fetchThreadById = false;
        state.currentThread = action.payload;
      })
      .addCase(fetchThreadById.rejected, (state, action) => {
        state.loading.fetchThreadById = false;
        state.error = action.payload || action.error.message;
      });

    // DELETE THREAD
    builder
      .addCase(deleteThread.pending, (state) => {
        state.loading.deleteThread = true;
        state.error = null;
      })
      .addCase(deleteThread.fulfilled, (state, action) => {
        state.loading.deleteThread = false;
        state.threads = state.threads.filter(
          (thread) => thread.id !== action.payload.id
        );
        if (
          state.currentThread &&
          state.currentThread.id === action.payload.id
        ) {
          state.currentThread = null;
        }
      })
      .addCase(deleteThread.rejected, (state, action) => {
        state.loading.deleteThread = false;
        state.error = action.payload || action.error.message;
      });

    // CREATE THREAD
    builder
      .addCase(createThread.pending, (state) => {
        state.loading.createThread = true;
        state.error = null;
      })
      .addCase(createThread.rejected, (state, action) => {
        state.loading.createThread = false;
        state.error = action.payload || action.error.message;
      });
  },
});

export const threadActions = threadSlice.actions;
export default threadSlice.reducer;
