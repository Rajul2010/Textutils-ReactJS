import { useEffect, useState } from "react";

export default function ToggleMode() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
 <div className="flex items-center justify-center gap-1"> <button
          onClick={() => setDarkMode(!darkMode)}
          className={`relative inline-flex h-4 w-8 items-center  rounded-full transition-colors duration-300 
    ${darkMode ? "bg-blue-600" : "bg-gray-600"}`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 
      ${darkMode ? "translate-x-4" : "translate-x-0"}`}
          />
        </button>
        <span className="dark:text-white font-semibold text-sm ">Enable Dark Mode</span>
</div>
       
  );
}
