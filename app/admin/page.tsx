import { configured, authorized } from "@/lib/auth";
import { read, storage } from "@/lib/store";
import { defaults } from "@/lib/portfolio";
import Editor from "./editor";
import "./admin.css";

export const metadata = {
  title: "Portfolio editor",
  robots: { index: false, follow: false },
};
export default async function Admin() {
  if (!configured || storage === "Unconfigured")
    return (
      <main className="studio">
        Set a strong PORTFOLIO_ADMIN_PASSWORD (24+ characters) and configure
        PORTFOLIO_DATABASE_URL on your server.
      </main>
    );
  if (!(await authorized())) return <Editor storage={storage} />;
  const initial = await read();
  const examples = defaults();
  return (
    <Editor
      storage={storage}
      examples={examples}
      initial={{ ...initial, content: { ...examples, ...initial.content } }}
    />
  );
}
