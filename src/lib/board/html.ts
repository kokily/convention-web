import "server-only";
import sanitizeHtml from "sanitize-html";
import { PUBLIC_BASE } from "@/lib/storage";

/** 에디터 HTML에서 허용한 태그만 남김 (이미지는 우리 저장소 것만) */
export function cleanHtml(html: string) {
  return sanitizeHtml(html, {
    allowedTags: [
      "p",
      "br",
      "h2",
      "h3",
      "strong",
      "em",
      "s",
      "u",
      "ul",
      "ol",
      "li",
      "blockquote",
      "a",
      "img",
      "hr",
    ],
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", {
        target: "_blank",
        rel: "noopener noreferrer",
      }),
    },
    exclusiveFilter: (frame) =>
      frame.tag === "img" && !frame.attribs.src?.startsWith(PUBLIC_BASE),
  });
}

/** 검색·요약용 순수 텍스트 */
export function toPlainText(html: string) {
  return sanitizeHtml(html.replace(/<\/(p|h2|h3|li|blockquote)>/g, "$& "), {
    allowedTags: [],
    allowedAttributes: {},
  })
    .replace(
      /&(amp|lt|gt|quot|#39|nbsp);/g,
      (_, entity: string) => ENTITIES[entity],
    )
    .replace(/\s+/g, " ")
    .trim();
}

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  "#39": "'",
  nbsp: " ",
};
