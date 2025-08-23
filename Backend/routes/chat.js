import { Router } from "express";
import {
  getAllThreads,
  getThreadById,
  deleteThreadById,
  createThread,
} from "../controllers/chat.controllers.js";

const chatRouter = Router();

chatRouter.get("/thread", getAllThreads);
chatRouter.get("/thread/:id", getThreadById);
chatRouter.delete("/thread/:id", deleteThreadById);
chatRouter.post("/thread", createThread);

export default chatRouter;
