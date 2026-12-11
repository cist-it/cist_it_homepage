const modules = import.meta.glob("./items/*.json", { eager: true });

export function getAllProjects() {
  const list = [];

  for (const [path, mod] of Object.entries(modules)) {
    const fileBase = path.split("/").pop()?.replace(/\.json$/i, "") ?? "";
    const content = mod?.default ?? mod;
    const item = Array.isArray(content) ? content[0] : content;

    if (!item) continue;

    const id = fileBase.startsWith("project")
      ? fileBase
      : `project${fileBase}`;

    list.push({
      ...item,
      id,
    });
  }

  return list;
}