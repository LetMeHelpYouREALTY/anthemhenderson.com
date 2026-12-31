import Link from "next/link";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import GbpMapEmbed from "@/components/shared/GbpMapEmbed";
import GbpSpecialHours from "@/components/shared/GbpSpecialHours";
import OfficeLocationBlock from "@/components/shared/OfficeLocationBlock";
import { createPageMetadata } from "@/lib/page-seo";
import { officeInfo, siteConfig } from "@/lib/site-config";
import {
  GBP_ADDRESS_FULL,
  GBP_PHONE_DISPLAY,
  GBP_SERVICE_AREAS,
  gbpRealEstateAgentNode,
} from "@/lib/gbp-nap";

export const metadata = createPageMetadata("/office-map");

const officeMapSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Office map",
  mainEntity: gbpRealEstateAgentNode(),
};

export default function OfficeMapPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(officeMapSchema) }}
      />
      <Navbar />
      <main className="bg-background pt-24 pb-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Office location
          </p>
          <h1 className="mt-2 text-balance text-4xl font-bold tracking-tight text-foreground">
            Office map for {siteConfig.name}
          </h1>
          <p
            data-speakable
            className="mt-4 max-w-3xl text-pretty text-base leading-relaxed text-muted-foreground"
          >
            The office for {siteConfig.name} is {GBP_ADDRESS_FULL}. Call{" "}
            {GBP_PHONE_DISPLAY}. Regular hours are Sunday through Saturday,{" "}
            {officeInfo.hours.display}. The map below pins that office. Service
            area: {GBP_SERVICE_AREAS.join(" and ")}.
          </p>

          <GbpMapEmbed className="mt-8" size="large" showPageLink={false} />

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-slate-900">
              <h2 className="text-xl font-bold">Office address and hours</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                {GBP_ADDRESS_FULL}. {officeInfo.brokerLicenseLine}. Open{" "}
                {officeInfo.hours.displayLong}.
              </p>
              <GbpSpecialHours className="mt-4 [&_p]:text-slate-900 [&_li]:text-slate-700" />
            </div>
            <OfficeLocationBlock
              actionsOnly
              className="rounded-xl border border-slate-200 bg-white p-6"
            />
          </div>

          <p className="mt-8 text-sm text-muted-foreground">
            <Link href="/contact" className="text-primary hover:underline">
              Contact Dr. Jan Duffy
            </Link>
            {" · "}
            <Link
              href="/google-business"
              className="text-primary hover:underline"
            >
              Google Business Profile
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
