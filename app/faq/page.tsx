import Navbar from "@/components/layouts/Navbar";
import { createPageMetadata } from "@/lib/page-seo";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import { Phone } from "lucide-react";
import { gbpFAQs } from "@/lib/gbp-schema";
import SchemaScript from "@/components/SchemaScript";
import {
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateWebPageSchema,
  combineSchemas,
} from "@/lib/schema";

export const metadata = createPageMetadata("/faq");

// Breadcrumb items
const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "FAQ", url: "/faq" },
];

const faqCategories = [
  {
    title: "Google Business Profile",
    faqs: gbpFAQs.map((faq) => ({ q: faq.question, a: faq.answer })),
  },
  {
    title: "About Working With Dr. Jan Duffy",
    faqs: [
      {
        q: "Why should I choose Dr. Jan Duffy?",
        a: "Dr. Jan Duffy is an Anthem Henderson REALTOR® licensed since 2008, with 500+ transactions and $127M+ in closed volume. She specializes in village matching, floor-plan comps, and gate logistics inside Anthem.",
      },
      {
        q: "What areas does Dr. Jan Duffy serve?",
        a: "Primary focus is Anthem Henderson — Sun City Anthem, Solera at Anthem, Anthem Country Club, Highlands, Coventry, and Terra Bella — with Henderson and greater valley context when buyers need compare sets.",
      },
      {
        q: "Does working with Dr. Jan cost more?",
        a: "No. Commission rates are negotiable and comparable to other full-service agents. Anthem-specific marketing and negotiation often protect sale price and net proceeds.",
      },
    ],
  },
  {
    title: "Buying a Home in Anthem",
    faqs: [
      {
        q: "How long does the Anthem buying process take?",
        a: "Typically 30–45 days from offer acceptance to closing. Cash purchases can close in as little as 7–14 days. Timeline depends on financing, inspections, HOA docs, and contingencies.",
      },
      {
        q: "Do I need a pre-approval before touring Anthem?",
        a: "Yes. Pre-approval clarifies budget before village tours and strengthens offers inside Country Club and competitive Sun City Anthem floor plans. Dr. Jan connects you with lenders who understand Anthem HOA dues.",
      },
      {
        q: "How much do I need for a down payment?",
        a: "Down payments vary: FHA 3.5%, conventional typically 3–20%, VA/USDA may require 0% when eligible. Dr. Jan connects you with lenders who specialize in these programs for Anthem purchases.",
      },
      {
        q: "Is now a good time to buy in Anthem?",
        a: "It depends on village and floor-plan inventory — not valley headlines. Well-priced Anthem homes still move; Country Club estates need dues-aware strategy. Call for live comps before you write.",
      },
      {
        q: "Does Dr. Jan help with new construction near Anthem?",
        a: "Yes. She represents buyers on new construction so the builder’s agent is not your only advocate — contract review, upgrades, and timing through close.",
      },
    ],
  },
  {
    title: "Selling Your Anthem Home",
    faqs: [
      {
        q: "What is my Anthem home worth today?",
        a: "Value depends on village, floor plan, elevation, lot position, and recent Anthem comps. Dr. Jan provides a free Anthem CMA from live MLS — not a valley algorithm.",
      },
      {
        q: "How long will it take to sell my Anthem home?",
        a: "Days on market vary by village and floor plan. Correct Anthem comps from day one matter more than valley averages — wrong comps cost weeks.",
      },
      {
        q: "What do I need to do to prepare my Anthem home for sale?",
        a: "Dr. Jan builds a village-specific prep list. Decluttering, minor repairs, fresh paint, and professional photography are usually the highest-ROI steps for Anthem buyers.",
      },
      {
        q: "How will Dr. Jan market my Anthem listing?",
        a: "Professional photography, virtual tours, MLS syndication, and messaging aimed at buyers already comparing Anthem villages — 55+, golf, and foothill searchers.",
      },
      {
        q: "Should I wait for Anthem prices to go higher?",
        a: "Timing the market is hard. Most sellers do better listing when ready with correct village comps. Dr. Jan can run a live Anthem CMA so you decide with current floor-plan data.",
      },
    ],
  },
  {
    title: "Investment Properties",
    faqs: [
      {
        q: "Is Anthem / Henderson good for real estate investing?",
        a: "Anthem and Henderson can offer rental demand and appreciation potential with no state income tax — but performance varies by village and property type. Dr. Jan analyzes specific Anthem opportunities with live numbers.",
      },
      {
        q: "What kind of returns can I expect?",
        a: "Returns vary by property type and location. Ask for a property-specific analysis rather than a valley average. Dr. Jan provides realistic projections for Anthem and Henderson inventory.",
      },
      {
        q: "Does Dr. Jan help with rental properties?",
        a: "Yes. She helps identify opportunities, analyze returns, and connect you with property management resources for Anthem and Henderson rentals.",
      },
    ],
  },
  {
    title: "Relocating to Anthem Henderson",
    faqs: [
      {
        q: "Can Dr. Jan help with relocations into Anthem?",
        a: "Yes. She coordinates remote village matching, video walkthroughs, and private showings so you compare Sun City Anthem, Solera, and Country Club before you fly in.",
      },
      {
        q: "Which Anthem villages should relocators compare first?",
        a: "Start with Sun City Anthem and Solera for 55+ paths, Anthem Country Club for guard-gated golf estates, and Highlands and Coventry for foothill single-family. Dr. Jan maps square footage, dues, commute times, and live comps.",
      },
      {
        q: "How does Anthem cost of living compare for California relocators?",
        a: "Nevada has no state income tax, and Anthem pricing often stretches CA equity further than coastal metros. Exact buy-power depends on village and floor plan — get a live Anthem budget map.",
      },
    ],
  },
  {
    title: "Working with Dr. Jan Duffy",
    faqs: [
      {
        q: "What is Dr. Jan Duffy's experience?",
        a: "Licensed since 2008, with $127M+ in Dr. Duffy Group career sales and 500+ clients. She specializes in Anthem residential, luxury Country Club, 55+, and relocation services.",
      },
      {
        q: "How do I contact Dr. Jan Duffy?",
        a: "Call or text (702) 500-0453 or email homes@heyberkshire.com. The office is 9406 W Lake Mead Blvd suite 100, Las Vegas, NV 89134. Regular hours are Sunday through Saturday, 8:00 AM-8:00 PM. Special hours: Dec 31, 2026 and Jan 1, 2027, closed.",
      },
      {
        q: "What areas does Dr. Jan cover?",
        a: "Anthem Henderson is the focus — Sun City Anthem, Solera, Country Club, Highlands, Coventry, Terra Bella — plus Henderson compare communities when needed.",
      },
    ],
  },
];

// Flatten all FAQs for schema generation
const allFaqs = faqCategories.flatMap((category) =>
  category.faqs.map((faq) => ({
    question: faq.q,
    answer: faq.a,
  })),
);

// Combined page schemas including all FAQs
const pageSchemas = combineSchemas(
  generateBreadcrumbSchema(breadcrumbs),
  generateWebPageSchema({
    name: "Frequently Asked Questions | Anthem Henderson",
    description:
      "Comprehensive FAQ about Anthem Henderson real estate, buying, selling, investing, and working with Dr. Jan Duffy.",
    url: "/faq",
    dateModified: "2026-12-31",
  }),
  generateFAQSchema(allFaqs),
);

export default function FAQPage() {
  return (
    <>
      {/* Combined JSON-LD Schema: Breadcrumb + WebPage + FAQPage (all categories) */}
      <SchemaScript schema={pageSchemas} id="faq-page-schema" />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Dr. Jan Duffy, REALTOR®
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-slate-600">
              Everything you need to know about working with Dr. Jan Duffy in
              Anthem Henderson
            </p>
          </div>

          {/* FAQ Categories */}
          <div className="max-w-4xl mx-auto space-y-12">
            {faqCategories.map((category) => (
              <section key={category.title}>
                <h2 className="text-2xl font-bold text-slate-900 mb-6 pb-2 border-b border-slate-200">
                  {category.title}
                </h2>
                <div className="space-y-4">
                  {category.faqs.map((faq, index) => (
                    <div key={index} className="bg-slate-50 rounded-lg p-6">
                      <h3 className="font-bold text-slate-900 mb-2">{faq.q}</h3>
                      <p className="text-slate-600">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* CTA */}
          <section className="mt-16 text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Still Have Questions?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Dr. Jan Duffy is happy to answer any questions about Anthem
              Henderson real estate or working together.
            </p>
            <a
              href="tel:+17025000453"
              className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call (702) 500-0453
            </a>
          </section>
        </div>

        {/* Last Updated */}
        <div className="text-center text-sm text-slate-500 mt-8">
          Last Updated: January 2026
        </div>
      </main>
      <RealScoutListings />
      <Footer />
    </>
  );
}
