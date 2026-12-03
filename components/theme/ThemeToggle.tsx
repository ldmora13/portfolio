
"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const mounted = useSyncExternalStore(
        () => () => {},
        () => true,
        () => false,
    );

    if (!mounted) {
        return (
            <div
                aria-hidden="true"
                className="h-5 w-[4.5rem]"
            />
        );
    }

    const isDark = theme === "dark";
    const targetTheme = isDark ? "light" : "dark";

    return (
        <button
            type="button"
            aria-label={`Switch to ${targetTheme} theme`}
            aria-pressed={isDark}
            onClick={() => setTheme(targetTheme)}
            className="flex w-[4.5rem] cursor-pointer items-center justify-start gap-1 text-center text-sm font-semibold uppercase text-neutral-800 transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current dark:text-neutral-200 sm:text-base"
        >
            {isDark ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{isDark ? "Light" : "Dark"}</span>
        </button>
    );
}
