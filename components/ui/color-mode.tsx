"use client";

import { ThemeProvider, useTheme } from "next-themes";
import type { ThemeProviderProps } from "next-themes";
import * as React from "react";

export interface ColorModeProviderProps extends ThemeProviderProps {}

export function ColorModeProvider(props: ColorModeProviderProps) {
  return (
    // The site is dark-only. forcedTheme sets the <html> class, but next-themes
    // still reports resolvedTheme from localStorage / the OS, so components
    // branching on resolvedTheme would render light styles for anyone who had
    // picked light before. A fresh storageKey with no system detection makes
    // resolvedTheme always "dark" too.
    <ThemeProvider
      attribute="class"
      disableTransitionOnChange
      forcedTheme="dark"
      defaultTheme="dark"
      enableSystem={false}
      storageKey="theme-dark-only"
      {...props}
    />
  );
}

export type ColorMode = "light" | "dark";

export interface UseColorModeReturn {
  colorMode: ColorMode;
  setColorMode: (colorMode: ColorMode) => void;
  toggleColorMode: () => void;
}

export function useColorMode(): UseColorModeReturn {
  const { resolvedTheme, setTheme, forcedTheme } = useTheme();
  const colorMode = forcedTheme || resolvedTheme;
  const toggleColorMode = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };
  return {
    colorMode: colorMode as ColorMode,
    setColorMode: setTheme,
    toggleColorMode,
  };
}

export function useColorModeValue<T>(light: T, dark: T) {
  const { colorMode } = useColorMode();
  return colorMode === "dark" ? dark : light;
}
