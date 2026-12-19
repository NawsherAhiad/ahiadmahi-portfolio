import { neon } from "@neondatabase/serverless";
import { mkdir, readFile, writeFile, rename } from "node:fs/promises";
import { cache } from "react";
import type { Content, Snapshot } from "./model";

const url = process.env.PORTFOLIO_DATABASE_URL;
const local = !url && process.env.NODE_ENV === "development";
export const storage = url ? "Neon" : local ? "Local preview" : "Unconfigured";
const dir = ".portfolio-local";
const sql = url ? neon(url) : null;

export const read = cache(async (): Promise<Snapshot> => {
  const empty = { version: 0, content: {} };
  if (sql) {
    const [row] =
      await sql`SELECT version, content FROM portfolio_content WHERE id = 1`;
    return row ? { version: row.version, content: row.content } : empty;
  }
  if (!local) return empty;
  try {
    return JSON.parse(await readFile(dir + "/content.json", "utf8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return empty;
    throw error;
  }
});

export async function save(content: Content, version: number) {
  if (sql) {
    const result =
      version === 0
        ? await sql`INSERT INTO portfolio_content(id,version,content) VALUES(1,1,${JSON.stringify(content)}::jsonb) ON CONFLICT DO NOTHING RETURNING version`
        : await sql`UPDATE portfolio_content SET version=version+1, content=${JSON.stringify(content)}::jsonb WHERE id=1 AND version=${version} RETURNING version`;
    return result.length === 1;
  }
  if (!local) throw Error();
  if ((await read()).version !== version) return false;
  await mkdir(dir, { recursive: true });
  const temp = dir + "/" + crypto.randomUUID();
  await writeFile(temp, JSON.stringify({ content, version: version + 1 }));
  await rename(temp, dir + "/content.json");
  return true;
}

export async function putFile(id: string, data: Buffer) {
  if (sql)
    await sql`INSERT INTO portfolio_files(id, bytes) VALUES(${id},decode(${data.toString("base64")},'base64'))`;
  else if (local) {
    await mkdir(dir, { recursive: true });
    await writeFile(dir + "/" + id, data);
  } else throw Error();
}
export async function getFile(id: string) {
  if (sql) {
    const [row] =
      await sql`SELECT encode(bytes,'base64') AS data FROM portfolio_files WHERE id=${id}`;
    if (row) return Buffer.from(row.data, "base64");
  } else if (local) return readFile(dir + "/" + id).catch(() => null);
}
