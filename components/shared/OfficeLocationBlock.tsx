import { Phone, MapPin, Calendar, Star, Navigation } from "lucide-react";
import { officeInfo, siteConfig } from "@/lib/site-config";
import {
  BOOK_CALL_URL,
  GBP_ADDRESS_FULL,
  GBP_DIRECTIONS_URL,
  GBP_ONLINE_APPOINTMENTS,
  GBP_PHONE_DISPLAY,
  GBP_PHONE_TEL,
  GBP_REVIEWS_URL,
  GBP_WRITE_REVIEW_URL,
} from "@/lib/gbp-nap";
import GbpMapEmbed from "@/components/shared/GbpMapEmbed";
import GbpSpecialHours from "@/components/shared/GbpSpecialHours";

type OfficeLocationBlockProps = {
  /** When true, render the Google Map pin */
  showMap?: boolean;
  /** When true, skip name/address/hours (page already shows NAP) */
  actionsOnly?: boolean;
  className?: string;
};

/**
 * GBP NAP with Call / Directions / Reviews / online appointment actions.
 */
export default function OfficeLocationBlock({
  showMap = false,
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
            Open {officeInfo.hours.display}, Sunday–Saturday
          </p>
          <GbpSpecialHours className="pt-2" />
          <p className="text-sm text-muted-foreground">
            {GBP_ONLINE_APPOINTMENTS}
          </p>
        </div>
      ) : null}

      <div className={`${actionsOnly ? "" : "mt-4 "}flex flex-wrap gap-3`}>
        <a
          href={`tel:${GBP_PHONE_TEL}`}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call {GBP_PHONE_DISPLAY}
        </a>
        <a
          href={GBP_DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100"
        >
          <Navigation className="h-4 w-4" aria-hidden="true" />
          Directions
        </a>
        <a
          href={BOOK_CALL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100"
        >
          <Calendar className="h-4 w-4" aria-hidden="true" />
          Book online
        </a>
        <a
          href={GBP_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100"
        >
          <Star className="h-4 w-4" aria-hidden="true" />
          View Google Reviews
        </a>
        <a
          href={GBP_WRITE_REVIEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100"
        >
          <Star className="h-4 w-4" aria-hidden="true" />
          Leave a Google Review
        </a>
      </div>

      {showMap ? <GbpMapEmbed className="mt-4" /> : null}
    </div>
  );
}
