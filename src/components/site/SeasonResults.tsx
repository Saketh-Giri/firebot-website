import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { frc2026, season } from "@/content/season";

export function FrcSeasonResults() {
  return (
    <Section id="results" heading={frc2026.heading} lede={frc2026.lede}>
      <dl className="mb-6 grid grid-cols-3 gap-2 border-y border-rule py-4 tabular-nums sm:gap-6">
        {[
          ["Official record", frc2026.record],
          ["California district rank", frc2026.districtRank],
          ["District points", frc2026.districtPoints],
        ].map(([label, value]) => (
          <div key={label} className="flex flex-col-reverse justify-end">
            <dt className="text-sm text-steel">{label}</dt>
            <dd className="font-display text-2xl text-fire sm:text-4xl">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <table className="results event-results">
        <caption>Competition results</caption>
        <thead>
          <tr>
            <th scope="col">Event</th>
            <th scope="col">Date</th>
            <th scope="col">Result</th>
          </tr>
        </thead>
        <tbody>
          {frc2026.events.map((event) => (
            <tr key={event.name}>
              <th scope="row">{event.name}</th>
              <td>{event.when}</td>
              <td>{event.result}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3 className="mt-8 mb-4">Judged awards</h3>
      <ul className="prose-list">
        {frc2026.awards.map((award) => (
          <li key={award.name}>
            <strong>{award.name}</strong> · {award.event}
          </li>
        ))}
      </ul>
      <div className="actions">
        <ButtonLink href={frc2026.source.href} variant="secondary" withArrow>
          {frc2026.source.label}
        </ButtonLink>
        <ButtonLink
          href={season.links.firstEvents}
          variant="secondary"
          withArrow
        >
          FIRST event records
        </ButtonLink>
      </div>
    </Section>
  );
}
