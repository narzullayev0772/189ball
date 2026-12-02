import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";

import { onest, unbounded } from "@/lib/fonts";
import type { Locale } from "@/locales";

interface RootShellProps {
  locale: Locale;
  children: ReactNode;
}

// Shared by the two root layouts: (uz) serves "/", (ru) serves "/ru".
export function RootShell({ locale, children }: RootShellProps) {
  return (
    // suppressHydrationWarning: next-themes sets the theme class on <html> before hydration.
    <html
      lang={locale}
      className={`${onest.variable} ${unbounded.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-background font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
