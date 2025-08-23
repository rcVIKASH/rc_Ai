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
  reducers: {
    setCurrentThread: (state, action) => {
      state.currentThread = action.payload;
    },
    clearCurrentThread: (state) => {
      state.currentThread = null;
    },
    // For handling streaming responses in real-time
    addMessageToCurrentThread: (state, action) => {
      if (state.currentThread) {
        state.currentThread.messages.push(action.payload);
      }
    },
    updateLastMessage: (state, action) => {
      if (state.currentThread && state.currentThread.messages.length > 0) {
        const lastMessage =
          state.currentThread.messages[state.currentThread.messages.length - 1];
        lastMessage.content += action.payload;
      }
    },
  },
  extraReducers: (builder) => {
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
      .addCase(createThread.fulfilled, (state, action) => {
        state.loading.createThread = false;
        // Update current thread with the response
        if (action.payload) {
          state.currentThread = action.payload;
          // Update threads list
          const existingThreadIndex = state.threads.findIndex(
            (thread) => thread._id === action.payload._id
          );
          if (existingThreadIndex >= 0) {
            state.threads[existingThreadIndex] = action.payload;
          } else {
            state.threads.unshift(action.payload);
          }
        }
      })
      .addCase(createThread.rejected, (state, action) => {
        state.loading.createThread = false;
        state.error = action.payload || action.error.message;
      });
  },
});

export const threadActions = {
  ...threadSlice.actions,
  setCurrentThread: threadSlice.actions.setCurrentThread,
  clearCurrentThread: threadSlice.actions.clearCurrentThread,
  addMessageToCurrentThread: threadSlice.actions.addMessageToCurrentThread,
  updateLastMessage: threadSlice.actions.updateLastMessage,
};

export default threadSlice.reducer;
