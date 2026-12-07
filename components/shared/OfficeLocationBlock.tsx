import { Phone, MapPin, Navigation, Star } from "lucide-react";
import { officeInfo, siteConfig } from "@/lib/site-config";
import {
  GBP_ADDRESS_FULL,
  GBP_DIRECTIONS_URL,
  GBP_MAPS_EMBED_URL,
  GBP_PHONE_DISPLAY,
  GBP_PHONE_TEL,
  GBP_REVIEWS_URL,
} from "@/lib/gbp-nap";

type OfficeLocationBlockProps = {
  /** Show the Google Map embed under the NAP block */
  showMap?: boolean;
  /** When true, skip name/address/hours (page already shows NAP) */
  actionsOnly?: boolean;
  className?: string;
};

/**
 * Verified GBP office NAP + Call / Directions / Reviews actions.
 * Address must match Google Business Profile exactly.
 */
export default function OfficeLocationBlock({
  showMap = true,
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

      <div
        className={`${actionsOnly ? "" : "mt-4 "}flex flex-wrap gap-3`}
      >
        <a
          href={`tel:${GBP_PHONE_TEL}`}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call {GBP_PHONE_DISPLAY}
        </a>
        <a
          href={GBP_DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
        >
          <Navigation className="h-4 w-4" aria-hidden="true" />
          Directions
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

      {showMap ? (
        <div className="mt-4 overflow-hidden rounded-xl border border-border">
          <iframe
            title={`Map to ${siteConfig.name} at ${GBP_ADDRESS_FULL}`}
            src={GBP_MAPS_EMBED_URL}
            className="h-64 w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      ) : null}
    </div>
  );
}
