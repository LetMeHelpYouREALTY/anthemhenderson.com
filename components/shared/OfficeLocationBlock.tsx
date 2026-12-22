import { Phone, MapPin, Calendar, Star } from "lucide-react";
import { officeInfo, siteConfig } from "@/lib/site-config";
import {
  BOOK_CALL_URL,
  GBP_ADDRESS_FULL,
  GBP_PHONE_DISPLAY,
  GBP_PHONE_TEL,
  GBP_REVIEWS_URL,
} from "@/lib/gbp-nap";

type OfficeLocationBlockProps = {
  /** Deprecated: no office map is shown */
  showMap?: boolean;
  /** When true, skip name/address/hours (page already shows NAP) */
  actionsOnly?: boolean;
  className?: string;
};

/**
 * Brokerage + license line with Call / Book a call / Reviews actions.
 */
export default function OfficeLocationBlock({
  actionsOnly = false,
  className = "",
}: OfficeLocationBlockProps) {
  return (
    <div className={className}>
      {!actionsOnly ? (
        <div className="space-y-1">
          <p className="text-sm font-semibold text-foreground">
            {siteConfig.name}
          </p>
          <p className="text-sm text-muted-foreground">
            <span className="inline-flex items-start gap-2">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>{GBP_ADDRESS_FULL}</span>
            </span>
          </p>
          <p className="text-sm text-muted-foreground">
            Open {officeInfo.hours.display}, 7 days
          </p>
        </div>
      ) : null}

      <div className={`${actionsOnly ? "" : "mt-4 "}flex flex-wrap gap-3`}>
        <a
          href={`tel:${GBP_PHONE_TEL}`}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call {GBP_PHONE_DISPLAY}
        </a>
        <a
          href={BOOK_CALL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
        >
          <Calendar className="h-4 w-4" aria-hidden="true" />
          Book a call
        </a>
        <a
          href={GBP_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
        >
          <Star className="h-4 w-4" aria-hidden="true" />
          View Google Reviews
        </a>
      </div>
    </div>
  );
}
