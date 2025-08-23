import { useSelector } from "react-redux";
import { User, Bot } from "lucide-react";

function MessagesDisplay() {
  const { currentThread, loading } = useSelector((state) => state.thread);

  if (loading.fetchThreadById) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-neutral-400">Loading messages...</div>
      </div>
    );
  }

  if (!currentThread || !currentThread.messages || currentThread.messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center text-neutral-400 max-w-md">
          <Bot className="w-12 h-12 mx-auto mb-4 text-neutral-500" />
          <h3 className="text-lg font-medium mb-2">Start a conversation</h3>
          <p className="text-sm">Send a message to begin chatting with RcAI</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6">
      <div className="max-w-3xl mx-auto space-y-6">
        {currentThread.messages.map((message, index) => (
          <div
            key={index}
            className={`flex gap-4 ${
              message.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {message.role === "assistant" && (
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
              </div>
            )}
            
            <div
              className={`max-w-[70%] ${
                message.role === "user"
                  ? "bg-white text-black rounded-2xl px-4 py-3"
                  : "bg-transparent text-neutral-100"
              }`}
            >
              <div className="whitespace-pre-wrap break-words text-base leading-7">
                {message.content}
              </div>
            </div>

            {message.role === "user" && (
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-neutral-600 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-neutral-200" />
                </div>
              </div>
            )}
          </div>
        ))}
        
        {/* Loading indicator for streaming response */}
        {loading.createThread && (
          <div className="flex gap-4 justify-start">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="bg-transparent text-neutral-100">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-neutral-400 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-neutral-400 rounded-full animate-pulse delay-100"></div>
                <div className="w-2 h-2 bg-neutral-400 rounded-full animate-pulse delay-200"></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MessagesDisplay;