import { sources } from "@/lib/data";

export function SourceTags({ ids }: { ids: string[] }) {
  return (
    <span className="muted" style={{ fontSize: ".8rem" }}>
      {" "}
      {ids.map((id) => (
        <a key={id} href={`#${id}`}>[{id}]</a>
      ))}
    </span>
  );
}

export function SourceList() {
  return (
    <ol style={{ paddingLeft: 18 }}>
      {Object.entries(sources).map(([id, s]) => (
        <li key={id} id={id} style={{ marginBottom: 10 }}>
          <strong>[{id}]</strong> {s.title} <span className="muted">({s.type})</span>
          <br />
          <a href={s.url} target="_blank" rel="noopener noreferrer" className="muted" style={{ wordBreak: "break-all" }}>{s.url}</a>
        </li>
      ))}
    </ol>
  );
}
