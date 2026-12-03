"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Moon, Sun } from "lucide-react";
import { Theme } from "@astryxdesign/core/theme";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Stack } from "@astryxdesign/core/Stack";
import { themes, defaultThemeSlug } from "../../astryx-themes";

type ThemeMode = "light" | "dark" | "system";

const STORAGE_KEY = "profile-theme-mode";

/**
 * Wraps the app in the AstryX neutral theme and owns the light/dark mode.
 * `mode` is a verified AstryX Theme prop ('light' | 'dark' | 'system').
 * The choice is persisted in localStorage; before JS runs the theme
 * follows the system preference.
 */
export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>("system");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "light" || stored === "dark") {
        setMode(stored);
      }
    } catch {
      // Storage unavailable (private mode, etc.) — keep system mode.
    }
  }, []);

  const toggleMode = useCallback(() => {
    setMode((current) => {
      const next: ThemeMode =
        current === "dark" ? "light" : current === "light" ? "dark" : "light";
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage failures; the toggle still works for the session.
      }
      return next;
    });
  }, []);

  const isDark = mode === "dark";

  return (
    <Theme theme={themes[defaultThemeSlug]} mode={mode}>
      <Stack direction="horizontal" hAlign="end" paddingBlockStart={2} paddingInlineEnd={2}>
        <IconButton
          label={isDark ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối"}
          icon={isDark ? <Sun size={18} /> : <Moon size={18} />}
          tooltip={isDark ? "Giao diện sáng" : "Giao diện tối"}
          variant="ghost"
          onClick={toggleMode}
        />
      </Stack>
      {children}
    </Theme>
  );
}
