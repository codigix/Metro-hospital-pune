import type { Passage } from "@/lib/diabetes";

/** Renders a verbatim PDF passage body (paragraphs, lead-in, bullet list, trailing paragraph). */
export function PassageBody({ x, className = "" }: { x: Passage; className?: string }) {
  return (
    <div className={`prose-med ${className}`}>
      {x.lead && <p>{x.lead}</p>}
      {x.list && <ul>{x.list.map((i) => <li key={i}>{i}</li>)}</ul>}
      {x.p?.map((t, i) => <p key={i}>{t}</p>)}
      {x.after && <p>{x.after}</p>}
    </div>
  );
}
