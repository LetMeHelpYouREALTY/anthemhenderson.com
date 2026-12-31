import { GBP_SPECIAL_HOURS } from "@/lib/gbp-nap";

type GbpSpecialHoursProps = {
  className?: string;
};

/** Visible GBP special hours so markup and page copy stay aligned. */
export default function GbpSpecialHours({
  className = "",
}: GbpSpecialHoursProps) {
  return (
    <div className={className}>
      <p className="text-sm font-semibold text-foreground">Special hours</p>
      <ul className="mt-1 space-y-1 text-sm text-muted-foreground">
        {GBP_SPECIAL_HOURS.map((entry) => (
          <li key={entry.date}>
            {entry.displayDate} ({entry.label}): Closed
          </li>
        ))}
      </ul>
    </div>
  );
}
