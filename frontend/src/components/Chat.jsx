import { CircleArrowUp } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createThread } from "../store/asyncThunk/threadThunk";

function Chat() {
  const [message, setMessage] = useState("");
  const dispatch = useDispatch();
  const { currentThread, loading } = useSelector((state) => state.thread);

  const handleSend = async () => {
    if (message.trim()) {
      const threadData = {
        threadId: currentThread?._id || null,
        message: message.trim()
      };

      try {
        await dispatch(createThread(threadData)).unwrap();
        setMessage("");
      } catch (error) {
        console.error("Failed to send message:", error);
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const isLoading = loading.createThread;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-neutral-900 via-neutral-900 to-transparent pt-8 pb-4">
      <div className="max-w-3xl mx-auto px-4">
        {/* Input Container */}
        <div className="relative bg-neutral-800 rounded-2xl border border-neutral-700 shadow-lg">
          {/* Main Input Area */}
          <div className="flex items-end p-3 gap-3">
            {/* Text Input */}
            <div className="flex-1 min-h-[44px] max-h-48">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Message RcAI..."
                disabled={isLoading}
                className="w-full bg-transparent text-neutral-100 placeholder-neutral-400 resize-none outline-none py-3 px-3 text-base leading-6 disabled:opacity-50"
                rows="1"
                style={{
                  minHeight: "24px",
                  height: "auto",
                }}
                onInput={(e) => {
                  e.target.style.height = "auto";
                  e.target.style.height =
                    Math.min(e.target.scrollHeight, 192) + "px";
                }}
              />
            </div>

            {/* Send Button */}
            <div className="flex-shrink-0">
              <button
                onClick={handleSend}
                disabled={!message.trim() || isLoading}
                className={`p-2 rounded-lg transition-colors ${
                  message.trim() && !isLoading
                    ? "bg-white text-black hover:bg-neutral-200"
                    : "bg-neutral-700 text-neutral-400 cursor-not-allowed"
                }`}
              >
                <CircleArrowUp className={`w-5 h-5 ${isLoading ? "animate-spin" : ""}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Additional Options */}
        <div className="flex justify-center mt-2 gap-4 text-xs text-neutral-500">
          <button className="hover:text-neutral-300 transition-colors">
            RcAI can make mistakes. Check important info.
          </button>
        </div>
      </div>
    </div>
  );
}

export default Chat;