import type { ReactNode } from "react";

export function Accordion({
  items,
}: {
  items: { title: string; content: ReactNode }[];
}) {
  return (
    <div>
      {items.map((item) => (
        <details className="disclosure" key={item.title}>
          <summary>{item.title}</summary>
          <div>{item.content}</div>
        </details>
      ))}
    </div>
  );
}
