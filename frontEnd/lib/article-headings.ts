import type { ExtraProps } from "react-markdown";

type Element = NonNullable<ExtraProps["node"]>;
type Node = Element["children"][number];

function plainText(node: Node): string {
  if (node.type === "text") return node.value;
  if (node.type !== "element") return "";
  if (node.tagName === "img") return String(node.properties.alt ?? "");
  return node.children.map(plainText).join("");
}

function element(tagName: string, properties: Element["properties"], children: Node[]): Element {
  return { type: "element", tagName, properties, children };
}

export function articleHeadings() {
  return (tree: { children: (Node | { type: "doctype" })[] }) => {
    const usedIds = new Set<string>();
    const items: Element[] = [];

    for (const heading of tree.children) {
      if (heading.type !== "element") continue;
      if (heading.tagName === "h1") heading.tagName = "h2";
      if (!/^h[2-6]$/.test(heading.tagName)) continue;

      const label = plainText(heading).replace(/\s+/g, " ").trim();
      if (!label) continue;

      const base = label
        .normalize("NFKC")
        .toLowerCase()
        .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
        .replace(/^-|-$/g, "") || "section";
      let id = base;
      for (let suffix = 2; usedIds.has(id); suffix++) id = `${base}-${suffix}`;
      usedIds.add(id);
      heading.properties.id = id;

      if (heading.tagName === "h2" || heading.tagName === "h3") {
        const link = element("a", { href: `#${encodeURIComponent(id)}` }, [{ type: "text", value: label }]);
        const classes = heading.tagName === "h3" ? ["article-contents-subsection"] : [];
        items.push(element("li", { className: classes }, [link]));
      }
    }

    if (items.length < 2) return;
    const label = element("p", { className: ["article-contents-title"] }, [{ type: "text", value: "On this page" }]);
    const list = element("ul", {}, items);
    tree.children.unshift(element("nav", {
      ariaLabel: "On this page",
      className: ["not-prose", "article-contents"],
    }, [label, list]));
  };
}
