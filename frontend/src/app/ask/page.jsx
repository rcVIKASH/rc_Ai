"use client";

import { useState } from "react";
import Link from "next/link";
import { PanelRightClose, PanelRightOpen } from "lucide-react";
import SideBar from "./SideBar";
import HeroPage from "./HeroPage";

function Page() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="flex h-screen w-screen bg-neutral-900 text-white">
      {/* Sidebar */}
      <div
        className={`transition-all duration-300 bg-neutral-800 border-r border-neutral-700 
        ${isCollapsed ? "w-16" : "w-64"}`}
      >
        <div className="flex items-center justify-between p-3 border-b border-neutral-700">
          {!isCollapsed && (
            <Link href="/ask" className="text-lg font-semibold cursor-pointer">
              Rc Ai
            </Link>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1 rounded hover:bg-neutral-700 cursor-pointer"
          >
            {isCollapsed ? (
              <PanelRightClose size={20} />
            ) : (
              <PanelRightOpen size={20} />
            )}
          </button>
        </div>
        <div className="p-2">
          <SideBar isCollapsed={isCollapsed} />
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        <div className="flex-1 overflow-y-auto bg-neutral-900 p-4">
          <HeroPage />
        </div>
      </div>
    </div>
  );
}

export default Page;
