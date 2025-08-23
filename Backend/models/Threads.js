import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["user", "assistant"],
      required: true,
    },
  }
);

const threadSchema = new mongoose.Schema(
  {
    messages: [messageSchema],
    title: {
      type: String,
      required: true,
      default: "New Chat",
    },
  },
  {
    timestamps: true,
  }
);


const Thread = mongoose.model("Thread", threadSchema);

export default Thread;