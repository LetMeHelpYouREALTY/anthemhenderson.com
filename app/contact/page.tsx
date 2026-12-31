import Navbar from "@/components/layouts/Navbar";
import { createPageMetadata } from "@/lib/page-seo";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Calendar,
  Star,
  Users,
  Shield,
} from "lucide-react";
import CalendlyWidget from "@/components/calendly/CalendlyWidget";
import { LeadCaptureForm } from "@/components/forms/LeadCaptureForm";
import OfficeLocationBlock from "@/components/shared/OfficeLocationBlock";
import Link from "next/link";
import { officeInfo } from "@/lib/site-config";
import { GBP_ADDRESS_FULL, gbpRealEstateAgentNode } from "@/lib/gbp-nap";
import GbpSpecialHours from "@/components/shared/GbpSpecialHours";

export const metadata = createPageMetadata("/contact");

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  mainEntity: gbpRealEstateAgentNode(),
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="text-center mb-12">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Dr. Jan Duffy, REALTOR®
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Contact Your Anthem Henderson REALTOR®
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Buying or selling in Anthem? Call Dr. Jan Duffy for village
              matching, floor-plan comps, and private showings — Sun City
              Anthem, Solera, Country Club, Highlands, and more.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Info & Map */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                Get In Touch
              </h2>
              <p className="text-slate-700 mb-8">
                This practice is exclusive to Anthem Henderson. Licensed since
                2008 · 35 years in Las Vegas — with Anthem village matching,
                floor-plan comps, and 55+ dual-path tours that valley-general
                agents skip.
              </p>

              {/* NAP Information */}
              <div className="space-y-4 mb-8">
                <div className="flex items-start bg-slate-50 rounded-lg p-4">
                  <Phone className="h-6 w-6 text-blue-600 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">
                      Phone (Call or Text)
                    </h3>
                    <a
                      href="tel:+17025000453"
                      className="text-2xl font-bold text-blue-600 hover:text-blue-700"
                    >
                      (702) 500-0453
                    </a>
                    <p className="text-sm text-slate-500 mt-1">
                      Sunday–Saturday, {officeInfo.hours.display}
                    </p>
                  </div>
                </div>

                <div className="flex items-start bg-slate-50 rounded-lg p-4">
                  <Mail className="h-6 w-6 text-blue-600 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Email</h3>
                    <a
                      href="mailto:homes@heyberkshire.com"
                      className="text-blue-600 hover:text-blue-700 font-medium"
                    >
                      homes@heyberkshire.com
                    </a>
                    <p className="text-sm text-slate-500 mt-1">
                      Typically respond within 2 hours
                    </p>
                  </div>
                </div>

                <div className="flex items-start bg-slate-50 rounded-lg p-4">
                  <MapPin className="h-6 w-6 text-blue-600 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">
                      Office Address
                    </h3>
                    <p className="text-slate-700 font-medium">
                      {GBP_ADDRESS_FULL}
                    </p>
                    <p className="text-sm text-slate-500 mt-1">
                      {officeInfo.brokerLicenseLine}
                    </p>
                  </div>
                </div>

                <div className="flex items-start bg-slate-50 rounded-lg p-4">
                  <Clock className="h-6 w-6 text-blue-600 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">
                      Office Hours
                    </h3>
                    <p className="text-slate-700">
                      {officeInfo.hours.displayLong}
                    </p>
                    <p className="text-sm text-slate-500 mt-1">
                      Sunday–Saturday, {officeInfo.hours.display}
                    </p>
                    <GbpSpecialHours className="mt-3" />
                  </div>
                </div>
              </div>

              <OfficeLocationBlock
                actionsOnly
                showMap
                className="mb-8 rounded-xl border border-slate-200 bg-white p-4"
              />

              {/* Credentials */}
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-slate-700">
                  <strong>Dr. Jan Duffy, REALTOR®</strong>
                  <br /> Licensed since 2008 · 35 years in Las Vegas
                </p>
              </div>
            </div>

            {/* Schedule Appointment - Calendly Widget */}
            <div>
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                <div className="bg-blue-600 text-white p-6 text-center">
                  <Calendar className="h-10 w-10 mx-auto mb-3" />
                  <h2 className="text-2xl font-bold mb-2">
                    Schedule an Appointment
                  </h2>
                  <p className="text-blue-100">
                    Book a time that works for you—phone consultation, property
                    showing, or an in-person meeting.
                  </p>
                </div>
                <CalendlyWidget height="600px" />
              </div>

              {/* Why Contact Dr. Jan */}
              <div className="mt-6 bg-slate-900 text-white rounded-xl p-6">
                <h3 className="font-bold text-lg mb-4">
                  Why Contact Dr. Jan Duffy?
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <Shield className="h-5 w-5 text-blue-400 mr-3 mt-0.5 flex-shrink-0" />
                    <p className="text-slate-300 text-sm">
                      <strong className="text-white">Trusted Advisor:</strong> A
                      Las Vegas REALTOR®.
                    </p>
                  </div>
                  <div className="flex items-start">
                    <Star className="h-5 w-5 text-blue-400 mr-3 mt-0.5 flex-shrink-0" />
                    <p className="text-slate-300 text-sm">
                      <strong className="text-white">Proven Results:</strong>{" "}
                      $127M+ in closed transactions; licensed since 2008 · 35
                      years in Las Vegas.
                    </p>
                  </div>
                  <div className="flex items-start">
                    <Users className="h-5 w-5 text-blue-400 mr-3 mt-0.5 flex-shrink-0" />
                    <p className="text-slate-300 text-sm">
                      <strong className="text-white">Referral Network:</strong>{" "}
                      Trusted agents nationwide for seamless relocations and
                      referrals.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <section className="mx-auto mt-16 max-w-3xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <h2 className="mb-2 text-2xl font-bold text-slate-900">
              Send a message
            </h2>
            <p className="mb-6 text-slate-600">
              Include the property address if you want village and street comps.
              Call (702) 500-0453 if you would rather talk now.
            </p>
            <LeadCaptureForm
              formType="contact"
              source="contact-page"
              defaultTags={["contact", "anthemhenderson.com"]}
            />
          </section>

          {/* Anthem villages */}
          <section className="max-w-5xl mx-auto mt-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">
              Anthem Henderson Villages
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Start inside Anthem — then compare nearby Henderson nodes only if
              the floor plan or budget needs a wider set.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                {
                  label: "Sun City Anthem",
                  href: "/55-plus-communities/sun-city-anthem",
                },
                {
                  label: "Solera at Anthem",
                  href: "/55-plus-communities/solera-anthem",
                },
                {
                  label: "Anthem Country Club",
                  href: "/neighborhoods/anthem-country-club",
                },
                {
                  label: "Anthem Highlands",
                  href: "/neighborhoods/anthem-highlands",
                },
                {
                  label: "Anthem Coventry",
                  href: "/neighborhoods/anthem-coventry",
                },
                {
                  label: "Terra Bella",
                  href: "/55-plus-communities/terra-bella",
                },
                { label: "Anthem listings", href: "/listings" },
                { label: "All neighborhoods", href: "/neighborhoods" },
              ].map((area) => (
                <Link
                  key={area.href + area.label}
                  href={area.href}
                  className="bg-slate-50 rounded-lg p-3 text-center hover:bg-blue-50 transition-colors"
                >
                  <span className="text-slate-700 font-medium text-sm">
                    {area.label}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Quick Contact Options */}
          <section className="max-w-4xl mx-auto mt-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">
              Prefer to Reach Out Directly?
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <a
                href="tel:+17025000453"
                className="flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white p-6 rounded-xl transition-colors"
              >
                <Phone className="h-8 w-8 mr-4" />
                <div className="text-left">
                  <div className="font-bold text-lg">Call Now</div>
                  <div className="text-blue-100">(702) 500-0453</div>
                </div>
              </a>
              <a
                href="mailto:homes@heyberkshire.com"
                className="flex items-center justify-center bg-slate-700 hover:bg-slate-800 text-white p-6 rounded-xl transition-colors"
              >
                <Mail className="h-8 w-8 mr-4" />
                <div className="text-left">
                  <div className="font-bold text-lg">Send Email</div>
                  <div className="text-slate-300">homes@heyberkshire.com</div>
                </div>
              </a>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="max-w-4xl mx-auto mt-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: "What should I expect during my first consultation?",
                  a: "Your consultation is a no-pressure conversation about your real estate goals. We'll discuss your timeline, budget, preferences, and answer any questions you have about the Anthem Henderson market. Whether you're buying, selling, or exploring options, I'll provide honest guidance tailored to your situation.",
                },
                {
                  q: "Do I need to be pre-approved before scheduling a showing?",
                  a: "For buyers, having a pre-approval letter strengthens your position, but it's not required for an initial consultation. I can connect you with trusted local lenders during our first meeting if you haven't started the financing process yet.",
                },
                {
                  q: "How quickly can you respond to inquiries?",
                  a: "I typically respond to calls, texts, and emails within 2 hours during business hours (8:00 AM-8:00 PM, Sunday–Saturday). Special hours: Dec 31, 2026 and Jan 1, 2027, closed. For urgent matters, calling or texting (702) 500-0453 is the fastest way to reach me.",
                },
                {
                  q: "Do you charge for consultations?",
                  a: "No. Initial consultations are always free and without obligation. Whether you're ready to move forward or just exploring your options, there's never any pressure.",
                },
                {
                  q: "Where is the Anthem Henderson office?",
                  a: "The office is 9406 W Lake Mead Blvd suite 100, Las Vegas, NV 89134. Call (702) 500-0453 before you visit. The Google Business Profile service area is Las Vegas, NV 89044 and Anthem, Henderson, NV 89052.",
                },
                {
                  q: "What are the office hours?",
                  a: "Regular hours are Sunday through Saturday, 8:00 AM-8:00 PM. Special hours: Dec 31, 2026, New Year's Eve, closed; Jan 1, 2027, New Year's Day, closed. Online appointments are available. Call (702) 500-0453.",
                },
              ].map((faq, index) => (
                <div key={index} className="bg-slate-50 rounded-lg p-6">
                  <h3 className="font-bold text-slate-900 mb-2">{faq.q}</h3>
                  <p className="text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Last Updated */}
        <div className="text-center text-sm text-slate-500 mt-8">
          Last Updated: December 2026
        </div>
      </main>
      <RealScoutListings />
      <Footer />
    </>
  );
}
