import { MessageSquarePlus, Share, Trash2 } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { deleteThread } from "@/store/asyncThunk/threadThunk";

function SideBar({ isCollapsed }) {
  const dispatch = useDispatch();
  const threads = useSelector((state) => state.thread.threads);


  const handleShare = async (item) => {
    try {
      // Get base URL from env (fallback for local dev)
      const baseUrl = process.env.FRONTEND_API_URL || "http://localhost:3000";

      // Build link
      const link = `${baseUrl}/ask/${item}`;

      // Copy to clipboard
      await navigator.clipboard.writeText(link);

      toast.success("Link copied to clipboard!");
    } catch (err) {
      //   console.error("Failed to copy:", err);
      toast.error("Failed to copy link.");
    }
  };

  const handleDelete = async (item) => {
    try {
      await dispatch(deleteThread(item)).unwrap();
      toast.success("Chat deleted successfully!");
    } catch (err) {
      console.error("Error deleting chat:", err);
      toast.error("Failed to delete chat.");
    }
  };

  const handleNewChat = () => {
    // Logic for starting a new chat
    console.log("New Chat Started");
  };

  if (isCollapsed) {
    return <div></div>;
  }

  return (
    <div className="p-2">
      {/* New Chat Button */}
      <button
        onClick={handleNewChat}
        className="flex items-center gap-2 w-full p-2 text-sm text-neutral-300 rounded-md hover:bg-neutral-700 transition-colors cursor-pointer "
      >
        <MessageSquarePlus size={16} />
        <span>New Chat</span>
      </button>

      {/* Chat Threads */}
      <div className="mt-6 text-sm text-neutral-300">
        <ul className="space-y-1">
          {threads.map((chat, index) => (
            <li
              key={index}
              className="group relative flex items-center gap-2 p-2 rounded-md cursor-pointer hover:bg-neutral-700 transition-colors"
            >
              {/* Chat title with proper spacing for buttons */}
              <span className="truncate pr-0 group-hover:pr-16 transition-all duration-150">{chat.title || "Untitled"}</span>

              {/* Actions - positioned absolutely to prevent layout shift */}
              <div className="absolute right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleShare(chat._id);
                  }}
                  className="p-1 rounded-md hover:bg-neutral-600 transition-colors"
                  title="Share chat"
                >
                  <Share size={16} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(chat._id);
                  }}
                  className="p-1 rounded-md hover:bg-neutral-600 transition-colors"
                  title="Delete chat"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default SideBar;
