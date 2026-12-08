import type { ReactNode } from "react";

/* Next templates remount when a route changes, replaying a modest entrance. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-transition">{children}</div>;
}
