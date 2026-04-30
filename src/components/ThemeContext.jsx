import { createContext, useContext, useState, useEffect } from "react";

var ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  var stored = localStorage.getItem("theme") || "dark";
  var [theme, setTheme] = useState(stored);

  useEffect(
    function () {
      var body = document.body;
      if (theme === "light") {
        body.style.filter = "invert(1) hue-rotate(180deg)";
        body.style.backgroundColor = "#ffffff";
      } else {
        body.style.filter = "";
        body.style.backgroundColor = "";
      }
      localStorage.setItem("theme", theme);
    },
    [theme],
  );

  function toggleTheme() {
    setTheme(function (prev) {
      if (prev === "dark") {
        return "light";
      }
      return "dark";
    });
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeToggle() {
  var ctx = useTheme();

  return (
    <button
      onClick={ctx.toggleTheme}
      className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors text-gray-300 hover:text-white text-lg"
      title="Toggle theme"
    >
      {ctx.theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
}
