import { ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";

function Navbar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="sticky top-0 flex justify-between items-center px-2 py-1 bg-neutral-900 border-neutral-700">
      {/* Left Side - AI Model Selector */}
      <div className="relative" ref={dropdownRef}>
        <button
          className="flex items-center gap-2 text-lg font-bold hover:text-neutral-300 transition-colors cursor-pointer px-3 py-2 rounded-md hover:bg-neutral-800"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <span>Rc Ai</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${
              isDropdownOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Dropdown Menu */}
        {isDropdownOpen && (
          <div className="absolute top-full left-0 mt-1 bg-neutral-800 border border-neutral-700 rounded-md shadow-lg min-w-56 z-50">
            <div className="px-3 py-2 text-sm text-neutral-400 border-b border-neutral-700 cursor-not-allowed">
              Current: openai/gpt-oss-120b
            </div>
            <div className="py-1">
              <span className="w-full text-left px-3 py-2 text-sm transition-colors cursor-not-allowed">
                Comming Soon...
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Right Side */}
      <div>
        <button className="px-4 py-1 rounded-md border border-neutral-600 hover:bg-neutral-700 transition-colors cursor-pointer shadow-md text-neutral-200">
          Login
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
