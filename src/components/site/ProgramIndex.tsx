import { programs } from "@/content/programs";
import { LinkedRow } from "@/components/ui/LinkedRow";
export function ProgramIndex() {
  return (
    <div>
      {programs.map((p) => (
        <LinkedRow
          key={p.slug}
          href={p.href}
          title={p.title}
          image={p.cover}
          detail={p.short}
        />
      ))}
    </div>
  );
}
