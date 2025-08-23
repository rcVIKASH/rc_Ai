import expressError from "../utils/expressError.js";
import ApiResponse from "../utils/ApiResponse.js";
import wrapAsync from "../utils/warpAsync.js";
import Thread from "../models/Threads.js";
import Groq from "groq-sdk";
import "dotenv/config";
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export const getAllThreads = wrapAsync(async (req, res, next) => {
  const threads = await Thread.find().sort({ updatedAt: -1 });
  if (!threads) {
    return next(new expressError("No threads found", 404));
  }
  res
    .status(200)
    .json(new ApiResponse(true, threads, "Threads fetched successfully"));
});

export const getThreadById = wrapAsync(async (req, res, next) => {
  const { _id } = req.params;
  const thread = await Thread.findById(_id);
  if (!thread) {
    return next(new expressError("Thread not found", 404));
  }
  res
    .status(200)
    .json(new ApiResponse(true, thread, "Thread fetched successfully"));
});

export const deleteThreadById = wrapAsync(async (req, res, next) => {
  const { _id } = req.params;
  const thread = await Thread.findByIdAndDelete(_id);
  if (!thread) {
    return next(new expressError("Thread not found", 404));
  }
  res
    .status(200)
    .json(new ApiResponse(true, null, "Thread deleted successfully"));
});

export const createThread = wrapAsync(async (req, res, next) => {
  const { threadId, message } = req.body;

  // Find or create thread
  let thread = threadId
    ? await Thread.findById(threadId)
    : await Thread.create({ title: "New Chat", messages: [] });

  if (!thread) return next(new expressError("Thread not found", 404));

  // Append new user message
  thread.messages.push({ role: "user", content: message });

  // Clean messages for Groq
  const cleanedMessages = thread.messages.map((msg) => ({
    role: msg.role,
    content: msg.content,
  }));

  // Send whole conversation to Groq (streaming)
  const stream = await groq.chat.completions.create({
    model: "openai/gpt-oss-120b",
    messages: cleanedMessages,
    stream: true,
  });

  // Set headers before streaming
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Transfer-Encoding", "chunked");
  res.setHeader("X-Thread-Id", thread._id.toString());

  let assistantReply = "";
  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content || "";
    assistantReply += content;
    res.write(content);
  }

  // Save assistant reply
  thread.messages.push({ role: "assistant", content: assistantReply });

  // Generate title if new thread
  if (!thread.title || thread.title === "New Chat") {
    try {
      const titleCompletion = await groq.chat.completions.create({
        model: "gemma2-9b-it",
        messages: [
          {
            role: "system",
            content:
              "Generate a very short title (max 6 words) summarizing this conversation.",
          },
          { role: "user", content: message },
        ],
        max_tokens: 20,
        temperature: 0.5,
      });

      const generatedTitle = titleCompletion.choices[0]?.message?.content?.trim();

      if (generatedTitle) {
        thread.title = generatedTitle;
      }
    } catch (err) {
      console.error("⚠️ Failed to generate title:", err.message);
      // fallback: simple heuristic
      thread.title = message.split(" ").slice(0, 6).join(" ");
    }
  }

  await thread.save();

  res.end();
});
