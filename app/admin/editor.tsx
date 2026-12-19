"use client";

import { useState, useEffect } from "react";
import type { Content, Snapshot, Entry } from "@/lib/model";

function title(row: Entry) {
  return (
    row.fields.find((f) => f.label.toLowerCase() === "title")?.value ||
    row.fields[0]?.value ||
    "Entry"
  );
}
export default function Editor({
  initial,
  examples,
  storage,
}: {
  initial?: Snapshot;
  examples?: Content;
  storage: string;
}) {
  const [draft, setDraft] = useState(initial);
  const [section, select] = useState("Site");
  const [message, notify] = useState("");
  const [busy, wait] = useState(false);
  const [dirty, mark] = useState(false);
  useEffect(() => {
    function warn(e: BeforeUnloadEvent) {
      e.preventDefault();
      e.returnValue = true;
    }
    if (dirty) window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  async function send(
    action: string,
    body: string | File,
    done: (data: { url: string; version: number }) => void,
  ) {
    wait(true);
    notify("");
    try {
      const r = await fetch("/api/editor?action=" + action, {
        method: "POST",
        headers: { "x-editor": "1" },
        body,
      });
      const data = await r.json();
      if (!r.ok) notify(data.message);
      else done(data);
    } catch {
      notify("Request failed. Check your connection and database settings.");
    } finally {
      wait(false);
    }
  }
  if (!draft || !examples)
    return (
      <main className="studio login">
        <p>Portfolio management</p>
        <h1>Sign in</h1>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(
              "login",
              String(new FormData(e.currentTarget).get("password")),
              () => location.reload(),
            );
          }}
        >
          <label>
            Admin password
            <input
              required
              name="password"
              type="password"
              autoComplete="current-password"
            />
          </label>
          <button disabled={busy} className="publish">
            Sign in
          </button>
          <p role="alert">{message}</p>
        </form>
      </main>
    );
  const rows = draft.content[section];
  function update(fn: (items: Entry[]) => void) {
    if (!draft) return;
    const items = structuredClone(rows);
    fn(items);
    setDraft({ ...draft, content: { ...draft.content, [section]: items } });
    mark(true);
    notify("");
  }
  const path = section === "Site" || section === "home" ? "/" : "/" + section;
  return (
    <main className="studio">
      <header>
        <div>
          <h1>Portfolio editor</h1>
          <small>
            {storage} · {dirty ? "Unpublished changes" : "Up to date"}
          </small>
        </div>
        <a target="_blank" rel="noopener" href={path}>
          View page ↗
        </a>
        <button
          disabled={busy}
          onClick={() => {
            if (!dirty || confirm("Discard unpublished changes?"))
              send("logout", "logout", () => {
                mark(false);
                location.reload();
              });
          }}
        >
          Sign out
        </button>
        <button
          className="publish"
          disabled={busy || !dirty}
          onClick={() =>
            send("save", JSON.stringify(draft), (data) => {
              setDraft({ ...draft, version: data.version });
              mark(false);
              notify("Changes published.");
            })
          }
        >
          {busy ? "Working…" : "Publish changes"}
        </button>
        {message && <p role="status">{message}</p>}
      </header>
      <div className="workspace">
        <nav>
          {Object.keys(examples).map((key) => (
            <button
              key={key}
              aria-current={key === section}
              onClick={() => {
                select(key);
                notify("");
              }}
              disabled={busy}
            >
              {key === "Site" ? "Site & CV" : key}
            </button>
          ))}
        </nav>
        <fieldset disabled={busy} key={section}>
          <h2>{section === "Site" ? "Site settings" : section}</h2>
          <p>
            {section === "Site"
              ? "Manage the header, shared links, academic CV and navigation labels."
              : "Edit this page below. Changes across all sections publish together."}
          </p>
          {rows.map((row, i) => (
            <details key={i + ":" + row.template} open={i === 0}>
              <summary>{i === 0 ? "Page details" : title(row)}</summary>
              {i > 0 && (
                <div className="actions">
                  <button
                    disabled={i === 1}
                    onClick={() =>
                      update((a) => a.splice(i - 1, 0, ...a.splice(i, 1)))
                    }
                  >
                    Move up
                  </button>
                  <button
                    disabled={i === rows.length - 1}
                    onClick={() =>
                      update((a) => a.splice(i + 1, 0, ...a.splice(i, 1)))
                    }
                  >
                    Move down
                  </button>
                  <button
                    onClick={() =>
                      update((a) => a.splice(i + 1, 0, structuredClone(row)))
                    }
                  >
                    Duplicate
                  </button>
                  <button
                    onClick={() =>
                      confirm("Remove this entry?") &&
                      update((a) => a.splice(i, 1))
                    }
                  >
                    Remove
                  </button>
                </div>
              )}
              {row.fields.map(({ label, kind, value }, j) => {
                const change = (v: string) =>
                  update((a) => {
                    a[i].fields[j].value = v;
                  });
                return (
                  <div key={j} className="field">
                    <label>
                      {label}
                      {kind === "image" || kind === "pdf" ? (
                        <>
                          {value &&
                            (kind === "image" ? (
                              <img alt="" src={value} />
                            ) : (
                              <a href={value} target="_blank" rel="noopener">
                                Open current PDF ↗
                              </a>
                            ))}
                          <input
                            type="file"
                            accept={
                              kind === "image"
                                ? "image/jpeg,image/png,image/webp"
                                : "application/pdf"
                            }
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              if (file.size > 4000000)
                                return notify("Choose a file under 4 MB.");
                              send("upload", file, (data) => change(data.url));
                            }}
                          />
                          <small>
                            Up to 4 MB · Uploaded files are public to anyone
                            with the link.
                          </small>
                        </>
                      ) : kind === "category" ? (
                        <select
                          value={value}
                          onChange={(e) => change(e.target.value)}
                        >
                          <option value="ai">AI / ML</option>
                          <option value="data">Data & databases</option>
                          <option value="software">Software</option>
                        </select>
                      ) : (
                        <textarea
                          rows={Math.min(
                            10,
                            Math.max(1, Math.ceil(value.length / 65)),
                          )}
                          value={value}
                          onChange={(e) => change(e.target.value)}
                        />
                      )}
                    </label>
                    {kind === "image" &&
                      value &&
                      ["activities", "projects"].includes(section) && (
                        <button onClick={() => change("")}>Remove photo</button>
                      )}
                  </div>
                );
              })}
            </details>
          ))}
          {examples[section].length > 1 && (
            <button
              onClick={() =>
                update((a) => a.push(structuredClone(examples[section][1])))
              }
            >
              + Add entry from example
            </button>
          )}
        </fieldset>
      </div>
    </main>
  );
}
