import api from "@/config/axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchThreads = createAsyncThunk(
  "thread/fetchThreads",
  async (thunkAPI) => {
    try {
      const response = await api.get("/thread");
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response ? error.response.data.message : error.message
      );
    }
  }
);

export const fetchThreadById = createAsyncThunk(
  "thread/fetchThreadById",
  async (threadId, thunkAPI) => {
    try {
      const response = await api.get(`/thread/${threadId}`);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response ? error.response.data.message : error.message
      );
    }
  }
);

export const deleteThread = createAsyncThunk(
  "thread/deleteThread",
  async (threadId, thunkAPI) => {
    try {
      // console.log("Deleting thread with ID (thunk):", threadId);

      const response = await api.delete(`/thread/${threadId}`);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response ? error.response.data.message : error.message
      );
    }
  }
);

export const createThread = createAsyncThunk(
  "thread/createThread",
  async (threadData, thunkAPI) => {
    try {
      const response = await api.post("/thread", threadData);
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response ? error.response.data.message : error.message
      );
    }
  }
);
