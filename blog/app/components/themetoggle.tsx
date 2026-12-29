"use client";
import { Sun } from "lucide-react";
import { Moon } from "lucide-react";
import { useState } from "react";
import { useTheme } from "next-themes";
export default function ThemeToggleButton() {
  const { setTheme } = useTheme();
  const [isToggled, setIsToggled] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setIsToggled((prev) => !prev)}
      className="rounded-md flex items-center text-white border-s-slate-200 "
    >
      {isToggled ? (
        <Moon
          onClick={() => setTheme("dark")}
          className="hover:text-red-500"
          size={30}
        />
      ) : (
        <Sun
          onClick={() => setTheme("light")}
          className="hover:text-red-500"
          size={30}
        />
      )}
    </button>
  );
}

