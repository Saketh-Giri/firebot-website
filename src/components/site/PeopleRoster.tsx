import Image from "next/image";
import type { PersonGroup } from "@/content/about/people";
import { clsx } from "@/lib/clsx";

export function PeopleRoster({
  groups,
  squarePortraits = false,
}: {
  groups: PersonGroup[];
  squarePortraits?: boolean;
}) {
  return (
    <div className="space-y-10">
      {groups.map((group) => (
        <section key={group.heading}>
          <h2 className="mb-5">{group.heading}</h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {group.people.map((person) => (
              <li className="border-b border-rule pb-4" key={person.name}>
                <div
                  className={clsx(
                    "relative mb-3 bg-panel",
                    squarePortraits ? "aspect-square" : "aspect-[4/3]",
                  )}
                >
                  {person.image ? (
                    <Image
                      src={person.image}
                      alt=""
                      fill
                      sizes="(min-width: 1408px) 411px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, calc(100vw - 40px)"
                      className="object-cover object-[center_30%]"
                    />
                  ) : (
                    <span
                      aria-hidden
                      className="grid h-full place-items-center font-display text-5xl text-steel"
                    >
                      {person.name
                        .split(" ")
                        .slice(0, 2)
                        .map((name) => name[0])
                        .join("")}
                    </span>
                  )}
                </div>
                <h3>{person.name}</h3>
                <p className="mt-1 text-steel">{person.role}</p>
                {(person.classOf || person.since) && (
                  <p className="text-sm text-steel">
                    {person.classOf ?? person.since}
                  </p>
                )}
                {person.bio && (
                  <details className="disclosure mt-2">
                    <summary aria-label={"Read bio for " + person.name}>
                      Read bio
                    </summary>
                    <div className="text-steel">{person.bio}</div>
                  </details>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
