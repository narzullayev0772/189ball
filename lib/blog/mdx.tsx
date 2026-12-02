import { evaluate } from "@mdx-js/mdx";
import type { MDXComponents } from "mdx/types";
import * as runtime from "react/jsx-runtime";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";

// Posts are written by agents and published automatically, and MDX can run JavaScript at build time.
// So a post may contain Markdown, math and our own components only: no import/export, no {expressions}
// (comments {/* … */} are fine), no JSX attributes with {expressions}, no unknown components.
const ALLOWED = new Set(["Lead", "AppCta"]);

interface Node {
  type: string;
  value?: string;
  name?: string | null;
  attributes?: { type: string; value?: unknown }[];
  children?: Node[];
}

function remarkSafe() {
  return (tree: Node) => {
    const walk = (node: Node) => {
      if (node.type === "mdxjsEsm")
        throw new Error("MDX post: import/export is not allowed");
      if (
        (node.type === "mdxFlowExpression" ||
          node.type === "mdxTextExpression") &&
        !/^\s*\/\*[\s\S]*\*\/\s*$/.test(node.value ?? "")
      )
        throw new Error(`MDX post: expression {${node.value}} is not allowed`);
      if (
        node.type === "mdxJsxFlowElement" ||
        node.type === "mdxJsxTextElement"
      ) {
        if (!node.name || !ALLOWED.has(node.name))
          throw new Error(
            `MDX post: <${node.name ?? ""}> is not allowed (only ${[...ALLOWED].join(", ")})`,
          );
        if (
          node.attributes?.some(
            (a) => a.type !== "mdxJsxAttribute" || typeof a.value === "object",
          )
        )
          throw new Error(
            `MDX post: <${node.name}> attributes must be plain strings`,
          );
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}

export async function renderMdx(source: string, components: MDXComponents) {
  const { default: Content } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [remarkSafe, remarkGfm, remarkMath],
    rehypePlugins: [[rehypeKatex, { throwOnError: true, output: "html" }]],
  });
  return <Content components={components} />;
}
