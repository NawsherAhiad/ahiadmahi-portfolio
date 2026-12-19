import { Children, cloneElement, isValidElement, type ReactNode } from "react";
import { templates } from "@/components/content";
import { projects } from "@/components/project-data";
import ProjectGallery from "@/components/project-gallery";
import { groups } from "@/components/navigation";
import { read } from "./store";
import type { Content, Entry, Field } from "./model";

const cv = "/assets/CV_academics_Md_Ahied_Mahi_Chowdhury.pdf";
const site: Record<string, string> = {
  Name: "Md. Ahied Mahi Chowdhury",
  Subtitle: "Computer Science · Research & Engineering",
  "Academic CV": cv,
  Email: "ahiedmahi17@gmail.com",
  ORCID: "https://orcid.org/0009-0008-1826-924X",
  GitHub: "https://github.com/NawsherAhiad",
  LinkedIn: "https://www.linkedin.com/in/muhammed-ahiad/",
  Footer: "© 2026 Md. Ahied Mahi Chowdhury",
  ...Object.fromEntries(
    groups.flatMap((g) => [
      [g.label, g.label],
      ...g.items.map((i) => [i.href, i.label]),
    ]),
  ),
};
export function settings(content: Content) {
  return Object.fromEntries(
    Object.keys(site).map((key, i) => [
      key,
      content.Site?.[0].fields[i]?.value ?? site[key as keyof typeof site],
    ]),
  );
}

const collections = new Set([
  "timeline",
  "teaching-grid",
  "skills-grid",
  "credential-gallery",
  "eca-grid",
  "research-grid",
  "education-grid",
]);
const labels: Record<string, string> = {
  h1: "Heading",
  h2: "Title",
  h3: "Title",
  h4: "Subtitle",
  p: "Description",
  li: "Detail",
  span: "Label",
  a: "Link text",
  dt: "Label",
  dd: "Value",
  "role-date": "Dates",
  kicker: "Caption",
};

// Read field definitions from the same trusted JSX used for public rendering.
// Only plain values and a choice of existing entry layout come from storage.
function build(section: keyof typeof templates, content: Content) {
  const config = settings(content);
  const shared = new Map(
    Object.entries(site)
      .filter(([key]) =>
        ["Academic CV", "Email", "GitHub", "ORCID", "LinkedIn"].includes(key),
      )
      .map(([k, v]) => [v, config[k]]),
  );
  shared.set("mailto:" + site.Email, "mailto:" + config.Email);
  const rows: Entry[] = [];
  const saved = content[section];
  function render(node: ReactNode, template: string, entry?: Entry) {
    const fields: Field[] = [];
    rows.push({ template, fields });
    function field(value: string, label: string, kind: Field["kind"] = "text") {
      if (shared.has(value)) return shared.get(value)!;
      const i = fields.push({ label, kind, value }) - 1;
      return entry?.fields[i]?.value ?? value;
    }
    function walk(child: ReactNode, label: string): ReactNode {
      if (typeof child === "string")
        return child.trim() && child !== "↗" ? field(child, label) : child;
      if (!isValidElement<Record<string, unknown>>(child)) return child;
      const p = child.props;
      const cls = String(p.className || "");
      const children = p.children as ReactNode;
      if (child.type === "svg" || p["aria-hidden"]) return child;
      if (child.type === ProjectGallery) {
        const items = projects.map((project) => ({
          template: "project",
          fields: Object.entries({ ...project, photo: "" }).map(
            ([key, value]): Field => ({
              label: key,
              value,
              kind:
                key === "category"
                  ? "category"
                  : key === "photo"
                    ? "image"
                    : "text",
            }),
          ),
        }));
        rows.push(...items);
        return (
          <ProjectGallery
            projects={(saved?.slice(1) ?? items).map((r) =>
              Object.fromEntries(r.fields.map((f) => [f.label, f.value])),
            )}
          />
        );
      }
      if (collections.has(cls)) {
        const nodes = Children.toArray(children);
        const list =
          saved?.slice(1) ??
          nodes.map((_, i) => ({ template: String(i), fields: [] }));
        return cloneElement(
          child,
          {},
          list.map((r, i) => {
            const element = render(nodes[Number(r.template)], r.template, r);
            return isValidElement<{ id?: string }>(element)
              ? cloneElement(element, {
                  key: i,
                  id:
                    i === list.findIndex((x) => x.template === r.template)
                      ? element.props.id
                      : undefined,
                })
              : element;
          }),
        );
      }
      if (cls === "eca-photo") {
        const src = field("", "Activity photo", "image");
        const alt = field("", "Photo description");
        return src ? (
          <figure className={cls}>
            <img src={src} alt={alt} />
          </figure>
        ) : (
          child
        );
      }
      const props: Record<string, unknown> = {};
      for (const key of [
        "title",
        "description",
        "aria-label",
        "alt",
        "src",
        "href",
      ]) {
        const value = p[key];
        if (typeof value !== "string" || !value) continue;
        if (key === "href" && cls === "credential-preview") continue;
        const kind =
          key === "src"
            ? "image"
            : key === "href"
              ? value.endsWith(".pdf")
                ? "pdf"
                : "link"
              : "text";
        props[key] = field(
          value,
          kind === "image"
            ? "Photo"
            : kind === "pdf"
              ? "PDF"
              : key === "href"
                ? "Destination"
                : key,
          kind,
        );
      }
      if (children === undefined) return cloneElement(child, props);
      const next = Children.map(children, (c) =>
        walk(c, labels[cls] ?? labels[String(child.type)] ?? "Text"),
      );
      if (cls === "credential-preview") {
        const img = next?.find((c) => isValidElement(c) && c.type === "img");
        if (isValidElement<{ src: string }>(img)) props.href = img.props.src;
      }
      return cloneElement(child, props, next);
    }
    return walk(node, "Text");
  }
  const body = render(templates[section], "main", saved?.[0]);
  return { body, rows };
}
export function defaults(): Content {
  const result: Content = {
    Site: [
      {
        template: "main",
        fields: Object.entries(site).map(([label, value]) => ({
          label,
          value,
          kind:
            value === cv ? "pdf" : value.startsWith("https:") ? "link" : "text",
        })),
      },
    ],
  };
  for (const section of Object.keys(templates) as (keyof typeof templates)[])
    result[section] = build(section, {}).rows;
  return result;
}
export async function Portfolio({
  section,
}: {
  section: keyof typeof templates;
}) {
  return build(section, (await read()).content).body;
}
