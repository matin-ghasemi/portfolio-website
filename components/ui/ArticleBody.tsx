import type { ArticleBlock, InlineToken } from "@/data/models";
import { Fragment } from "react";

function Inline({ tokens }: { tokens: InlineToken[] }) {
  return <>{tokens.map((token, i) => {
    switch (token.kind) {
      case "bold": return <strong key={i}>{token.text}</strong>;
      case "italic": return <em key={i}>{token.text}</em>;
      case "code": return <code key={i} className="rounded-sm bg-surface-muted px-1 text-sm wrap-anywhere">{token.text}</code>;
      case "link": return <a key={i} href={token.href} className="text-link">{token.text}</a>;
      default: return <Fragment key={i}>{token.text}</Fragment>;
    }
  })}</>;
}

export default function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return <div className="min-w-0 space-y-5">
    {blocks.map((block, i) => {
      switch (block.kind) {
        case "heading": {
          const Heading = (`h${block.level}`) as "h2" | "h3" | "h4" | "h5" | "h6";
          return <Heading key={i} id={block.id} className={`${block.level === 2 ? "section-title mt-10" : "entry-title mt-7"} scroll-mt-6`}>{block.text}</Heading>;
        }
        case "paragraph": return <p key={i} className="wrap-anywhere"><Inline tokens={block.content} /></p>;
        case "quote": return <blockquote key={i} className="max-w-[65ch] border-l-2 border-accent pl-4 italic"><Inline tokens={block.content} /></blockquote>;
        case "list": {
          const List = block.ordered ? "ol" : "ul";
          return <List key={i} start={block.ordered ? block.start : undefined} className={`max-w-[65ch] space-y-2 pl-6 wrap-anywhere ${block.ordered ? "list-decimal" : "list-disc"}`}>
            {block.items.map((item, j) => <li key={j}><Inline tokens={item} /></li>)}
          </List>;
        }
        case "code": return <pre key={i} tabIndex={0} aria-label={block.language ? `${block.language} code` : "Code block"} className="max-w-full overflow-x-auto rounded-sm border border-border bg-surface-muted p-4 text-sm"><code>{block.text}</code></pre>;
        case "image": return <figure key={i} className="min-w-0">
          {/* Content authors can insert a local image without measuring its dimensions. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={block.src} alt={block.alt} loading="lazy" decoding="async" className="h-auto max-w-full border border-border" />
          {block.caption && <figcaption className="meta-text mt-3">{block.caption}</figcaption>}
        </figure>;
        case "table": return <div key={i} tabIndex={0} role="region" aria-label="Article table" className="max-w-full overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead><tr>{block.header.map((cell, j) => <th scope="col" key={j} className="border border-border bg-surface-muted p-3"><Inline tokens={cell} /></th>)}</tr></thead>
            <tbody>{block.rows.map((row, j) => <tr key={j}>{row.map((cell, k) => <td key={k} className="border border-border p-3"><Inline tokens={cell} /></td>)}</tr>)}</tbody>
          </table>
        </div>;
      }
    })}
  </div>;
}
