import api from "@/config/axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchThreads = createAsyncThunk(
  "thread/fetchThreads",
  async (_, thunkAPI) => {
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
      // Add user message to current thread state immediately
      const state = thunkAPI.getState();
      const currentThread = state.thread.currentThread;
      
      // Dispatch action to add user message immediately
      thunkAPI.dispatch({
        type: 'thread/addMessageToCurrentThread',
        payload: { role: 'user', content: threadData.message }
      });

      // Add assistant message placeholder
      thunkAPI.dispatch({
        type: 'thread/addMessageToCurrentThread',
        payload: { role: 'assistant', content: '' }
      });

      // Create axios instance for streaming
      const response = await api.post('/thread', threadData, {
        responseType: 'stream',
        adapter: 'fetch' // Use fetch adapter for better streaming support
      });

      const threadId = response.headers['X-Thread-Id'];
      let assistantResponse = '';

      // Handle streaming response
      if (response.data && response.data.getReader) {
        const reader = response.data.getReader();
        const decoder = new TextDecoder();

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          
          const chunk = decoder.decode(value, { stream: true });
          assistantResponse += chunk;
          
          // Update last message (assistant response) with new chunk
          thunkAPI.dispatch({
            type: 'thread/updateLastMessage',
            payload: chunk
          });
        }
      } else {
        // Fallback for non-streaming response
        assistantResponse = response.data;
      }

      // Fetch the updated thread after streaming is complete
      if (threadId) {
        const updatedThreadResponse = await api.get(`/thread/${threadId}`);
        return updatedThreadResponse.data.data;
      }

      // If no threadId, return current state with messages
      return {
        ...currentThread,
        _id: threadId,
        messages: [
          ...(currentThread?.messages || []),
          { role: 'user', content: threadData.message },
          { role: 'assistant', content: assistantResponse }
        ]
      };

    } catch (error) {
      console.error('Create thread error:', error);
      return thunkAPI.rejectWithValue(
        error.response ? error.response.data.message : error.message
      );
    }
  }
);