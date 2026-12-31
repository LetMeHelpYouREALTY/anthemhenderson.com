import Link from "next/link";
import {
  GBP_ADDRESS_FULL,
  GBP_MAP_EMBED_URL,
  GBP_MAPS_URL,
  GBP_OFFICE_MAP_PATH,
  GBP_PHONE_DISPLAY,
} from "@/lib/gbp-nap";
import { siteConfig } from "@/lib/site-config";

type GbpMapEmbedProps = {
  className?: string;
  /** Larger map for the dedicated office map page */
  size?: "default" | "large";
  /** Hide the link to the office map page when already on that page */
  showPageLink?: boolean;
};

/** Custom office map card pinned to the Google Business Profile location. */
export default function GbpMapEmbed({
  className = "",
  size = "default",
  showPageLink = true,
}: GbpMapEmbedProps) {
  const mapHeight = size === "large" ? "h-[28rem]" : "h-72";

  return (
    <figure
      className={`overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-900 ${className}`}
    >
      <figcaption className="border-b border-slate-200 px-4 py-3">
        <p className="text-sm font-semibold">{siteConfig.name}</p>
        <p className="mt-1 text-sm text-slate-600">{GBP_ADDRESS_FULL}</p>
        <p className="text-sm text-slate-600">{GBP_PHONE_DISPLAY}</p>
      </figcaption>
      <iframe
        title={`Office map for ${siteConfig.name} at ${GBP_ADDRESS_FULL}`}
        src={GBP_MAP_EMBED_URL}
        className={`${mapHeight} w-full border-0 bg-slate-100`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <div className="flex flex-wrap gap-x-4 gap-y-1 px-4 py-3 text-sm">
        <a
          href={GBP_MAPS_URL}
          className="font-medium text-blue-700 underline-offset-2 hover:underline"
          rel="noopener noreferrer"
          target="_blank"
        >
          Open office map in Google Maps
        </a>
        {showPageLink ? (
          <Link
            href={GBP_OFFICE_MAP_PATH}
            className="font-medium text-blue-700 underline-offset-2 hover:underline"
          >
            View the office map page
          </Link>
        ) : null}
      </div>
    </figure>
  );
}
