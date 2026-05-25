import { useCallback, useEffect, useState } from "react";
import { loadDarkMode, saveDarkMode } from "../storage/gameStorage";

export function useDarkMode() {
  const [isDark, setIsDark] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadDarkMode().then((value) => {
      if (value !== null) {
        setIsDark(value);
      }
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (loaded) {
      saveDarkMode(isDark);
    }
  }, [isDark, loaded]);

  const toggle = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  return { isDark, toggle, loaded };
}
