import type { ReactNode } from "react";

export function ShowcaseGrid({ children }: { children: ReactNode }) {
  return (
    <div className="pointer-events-auto relative mx-4 grid gap-4 rounded-2xl border border-white/20 bg-white/10 p-3 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-black/20 md:mx-6 md:grid-cols-2 md:gap-6 md:p-6">
      {children}
    </div>
  );
}
