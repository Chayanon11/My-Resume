"use client";

import { Toaster } from "sonner";
import { LanguageProvider } from "@/lib/i18n";
import { ThemeProvider } from "@/lib/theme";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <LanguageProvider>
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "var(--bg-panel)",
              color: "var(--text-main)",
              border: "1px solid var(--line-strong)",
              borderRadius: "10px",
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
            },
          }}
        />
      </LanguageProvider>
    </ThemeProvider>
  );
}
