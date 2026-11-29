import { Fragment, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Renders the simple text format used for service sections in the admin:
 * blank line = new paragraph, lines starting with "- " = bullet list, **text** = bold.
 */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="font-semibold text-foreground">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

type Block = { type: "p"; text: string } | { type: "ul"; items: string[] };

function parse(body: string): Block[] {
  const blocks: Block[] = [];
  for (const chunk of body.replace(/\r\n/g, "\n").split(/\n\s*\n/)) {
    let para: string[] = [];
    let list: string[] = [];
    const flushPara = () => {
      if (para.length) blocks.push({ type: "p", text: para.join(" ") });
      para = [];
    };
    const flushList = () => {
      if (list.length) blocks.push({ type: "ul", items: list });
      list = [];
    };
    for (const raw of chunk.split("\n")) {
      const line = raw.trim();
      if (!line) continue;
      if (/^[-•]\s+/.test(line)) {
        flushPara();
        list.push(line.replace(/^[-•]\s+/, ""));
      } else {
        flushList();
        para.push(line);
      }
    }
    flushPara();
    flushList();
  }
  return blocks;
}

export function RichText({ body, className }: { body: string; className?: string }) {
  return (
    <div className={cn("space-y-5 text-base leading-[1.8] text-muted sm:text-[1.0625rem]", className)}>
      {parse(body).map((block, i) =>
        block.type === "p" ? (
          <p key={i}>{inline(block.text)}</p>
        ) : (
          <ul key={i} className="space-y-3">
            {block.items.map((item, j) => (
              <li key={j} className="flex gap-3">
                <span className="mt-[0.8em] h-px w-3 shrink-0 bg-gold" aria-hidden />
                <span>{inline(item)}</span>
              </li>
            ))}
          </ul>
        )
      )}
    </div>
  );
}

/** ASCII anchor id from a heading, so in-page links work in both languages. */
export function anchorId(heading: string, index: number) {
  const slug = heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
  return slug || `section-${index + 1}`;
}
