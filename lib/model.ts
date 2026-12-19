export type Field = {
  label: string;
  kind: "text" | "link" | "image" | "pdf" | "category";
  value: string;
};
export type Entry = { template: string; fields: Field[] };
export type Content = Record<string, Entry[]>;
export type Snapshot = { version: number; content: Content };

export function validate(input: Content, defaults: Content) {
  const clean: Content = {};
  for (const [section, examples] of Object.entries(defaults)) {
    const rows = input[section];
    if (!Array.isArray(rows) || !rows.length || rows.length > 150)
      throw Error();
    clean[section] = rows.map((row, index) => {
      const example = examples.find((e) => e.template === row.template);
      if (!example || (index === 0) !== (row.template === "main"))
        throw Error();
      const fields = example.fields.map((field, i) => {
        const value = row.fields[i].value;
        if (typeof value !== "string" || value.length > 12000) throw Error();
        if (
          field.kind === "category" &&
          !["ai", "data", "software"].includes(value)
        )
          throw Error();
        if (
          field.kind === "link" &&
          !/^(https:\/\/|mailto:|\/(?!\/)|#)/i.test(value)
        )
          throw Error();
        if (
          ["link", "image", "pdf"].includes(field.kind) &&
          /[\x00-\x20\\]/.test(value)
        )
          throw Error();
        if (
          ["image", "pdf"].includes(field.kind) &&
          value &&
          !/^\/(assets|media)\/[\w./-]+$/.test(value)
        )
          throw Error();
        return { ...field, value };
      });
      return { template: example.template, fields };
    });
  }
  return clean;
}
