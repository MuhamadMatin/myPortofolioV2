export const useTheme = () => {
  const isDark = useState<boolean>("theme-dark", () => false);
  const isInitialized = useState<boolean>("theme-initialized", () => false);

  const applyTheme = (dark: boolean) => {
    if (!import.meta.client) return;
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  };

  const initTheme = () => {
    if (!import.meta.client || isInitialized.value) return;
    const saved = localStorage.getItem("theme");
    const prefersDark =
      saved === "dark" ||
      (saved === null &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);
    isDark.value = prefersDark;
    document.documentElement.classList.toggle("dark", prefersDark);
    isInitialized.value = true;
  };

  const toggleTheme = () => {
    isDark.value = !isDark.value;
    applyTheme(isDark.value);
  };

  return {
    isDark,
    initTheme,
    toggleTheme,
  };
};
