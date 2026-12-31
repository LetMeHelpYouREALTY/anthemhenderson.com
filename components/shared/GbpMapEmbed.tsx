import {
  GBP_ADDRESS_FULL,
  GBP_MAP_EMBED_URL,
  GBP_MAPS_URL,
} from "@/lib/gbp-nap";

type GbpMapEmbedProps = {
  className?: string;
};

/** Google Map pin for the GBP office location. */
export default function GbpMapEmbed({ className = "" }: GbpMapEmbedProps) {
  return (
    <div className={className}>
      <iframe
        title={`Map of ${GBP_ADDRESS_FULL}`}
        src={GBP_MAP_EMBED_URL}
        className="h-64 w-full rounded-xl border border-slate-200 bg-slate-100"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <p className="mt-2 text-sm">
        <a
          href={GBP_MAPS_URL}
          className="font-medium text-blue-700 underline-offset-2 hover:underline"
          rel="noopener noreferrer"
          target="_blank"
        >
          Open {GBP_ADDRESS_FULL} in Google Maps
        </a>
      </p>
    </div>
  );
}
