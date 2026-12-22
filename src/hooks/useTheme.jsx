import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

// Custom hook used by Header (Wiam) and the admin pages (Safae)
export function useTheme() {
  return useContext(ThemeContext);
}