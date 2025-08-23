import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";


const app = express();
// const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });



app.use(express.json());
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(cookieParser());


// Routes
import chatRouter from "./routes/chat.js";
app.use("/api", chatRouter);



app.get("/", (req, res) => {
  res.json({ status: "OK", message: "Server is healthy" });
});




// app.get("/api/chat", async (req, res) => {
//   // Set headers so client knows this is a streaming response
//   res.setHeader("Content-Type", "text/plain; charset=utf-8");
//   res.setHeader("Transfer-Encoding", "chunked");

//   try {
//     const stream = await groq.chat.completions.create({
//       messages: [
//         {
//           role: "user",
//           content: "All states of India",
//         },
//       ],
//       model: "openai/gpt-oss-120b",
//       stream: true,
//     });

//     // Stream tokens to client as they come
//     for await (const chunk of stream) {
//       const content = chunk.choices[0]?.delta?.content || "";
//       res.write(content);
//     }

//     res.end(); // finish the HTTP response
//   } catch (err) {
//     console.error("❌ Error:", err);
//     res.status(500).send("Something went wrong");
//   }
// });




// Error handling middleware

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  res.status(statusCode).json({
    status: "error",
    message,
  });
});

export default app;
