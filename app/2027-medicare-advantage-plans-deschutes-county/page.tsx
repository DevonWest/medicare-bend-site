import type { Metadata } from "next";
import Link from "next/link";
import GuideArticle from "@/components/GuideArticle";
import {
  CMS_PLAN_LANDSCAPE,
  MEDICARE_PLAN_COMPARE,
  PRAXIS_2027_INSURANCE_UPDATE,
  ST_CHARLES_INSURANCE,
  SUMMIT_MEDICARE,
} from "@/lib/guideSources";
import { siteConfig } from "@/lib/site";

const path = "/2027-medicare-advantage-plans-deschutes-county";
const title = "2027 Medicare Advantage Plans in Deschutes County";
const description =
  "See the four Medicare Advantage plans listed for Deschutes County in CMS’s November 2026 file for the 2027 plan year, plus High Lakes and St. Charles network updates.";
const sources = [
  CMS_PLAN_LANDSCAPE,
  {
    href: "https://www.cms.gov/files/zip/cy2027-landscape-202611.zip",
    label: "2027 plan landscape, November 2026 release (ZIP)",
    publisher: "Centers for Medicare & Medicaid Services",
  },
  MEDICARE_PLAN_COMPARE,
  PRAXIS_2027_INSURANCE_UPDATE,
  ST_CHARLES_INSURANCE,
  {
    href: "https://pacificsource.com/article/continued-access-care-through-st-charles-health-system",
    label: "October 2026 St. Charles agreement for 2027 Medicare plans",
    publisher: "PacificSource",
  },
  SUMMIT_MEDICARE,
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: siteConfig.url + path },
  openGraph: {
    images: ["/opengraph-image"],
    title,
    description,
    url: siteConfig.url + path,
    type: "article",
  },
};

const statusRows = [
  [
    "Official 2027 Deschutes County plan count",
    "Four listed by CMS",
    "Three PacificSource plans are open to general enrollment, subject to Medicare eligibility. A fourth is a Dual Eligible Special Needs Plan (D-SNP), with separate eligibility requirements.",
  ],
  [
    "2027 premiums and benefits",
    "Available by plan",
    "Use Medicare Plan Compare with your ZIP code and read the 2027 plan documents for current premiums, copays, benefits and limits.",
  ],
  [
    "Praxis / High Lakes participation",
    "Partly confirmed",
    "Praxis says it will not accept UnitedHealthcare Medicare Advantage in Oregon in 2027. Verify other plans by exact plan, location and clinician.",
  ],
  [
    "St. Charles participation",
    "Plan-specific",
    "PacificSource announced a St. Charles agreement that includes Medicare plans in 2027. Verify your exact plan, facility and clinician.",
  ],
  [
    "Summit Health participation",
    "General statement",
    "Summit says it accepts Medicare, Medicare Advantage, and all Medicare Supplement plans; confirm the exact 2027 product and clinician.",
  ],
] as const;

const faqItems = [
  {
    question: "How many 2027 Medicare Advantage plans does CMS list for Deschutes County?",
    answer:
      "CMS’s November 2026 file lists four individual Medicare Advantage plans for the 2027 plan year in Deschutes County, all from PacificSource. Three are general-enrollment plans and one is a Dual Eligible Special Needs Plan. The count excludes stand-alone Part D and employer plans. Check Medicare Plan Compare for current options at your ZIP code.",
  },
  {
    question: "Will every Deschutes County provider accept the same 2027 plans?",
    answer:
      "No. Hospitals, clinics, individual clinicians, laboratories, imaging centers, and other suppliers can have different contracts. Confirm each one under the full plan name and ID.",
  },
  {
    question: "Can I use a carrier’s statewide provider announcement as proof of local coverage?",
    answer:
      "No. A statewide provider statement does not establish that a matching plan is sold at your ZIP code or that every location and clinician participates.",
  },
  {
    question: "What should I compare when choosing a 2027 plan?",
    answer:
      "Compare covered prescriptions, pharmacy pricing, local providers, referrals and authorizations, premium, likely medical cost sharing, annual maximum out-of-pocket exposure, and travel access.",
  },
] as const;

export default function DeschutesCountyMedicareAdvantage2027Page() {
  return (
    <GuideArticle
      path={path}
      title={title}
      description={description}
      crumb="Deschutes County 2027 Plans"
      published="2026-09-27"
      modified="2026-12-04"
      sources={sources}
      articleType="NewsArticle"
      articleSection="Deschutes County Medicare Advantage"
      keywords={[
        "2027 Medicare Advantage Deschutes County",
        "Bend Medicare Advantage plans 2027",
        "Deschutes County Medicare plans",
        "Central Oregon Medicare provider networks",
      ]}
      faqItems={faqItems}
      ctaHeading="Compare 2027 Deschutes County Plans"
      ctaSubheading="A local licensed agent can help verify availability, doctors, prescriptions, and total expected cost."
    >
      <p>
        CMS lists four individual Medicare Advantage plans in Deschutes County for 2027, all from
        PacificSource, in its November 2026 landscape file. That is a dated snapshot, not a guarantee
        of what you can enroll in today. Check Medicare Plan Compare with your ZIP code.
      </p>

      <aside className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-6 text-base text-amber-950">
        <strong>What the four plans include:</strong> Oregon Basic does not include Part D.
        Cascade Classic Rx and Cascade Premier Rx include Part D. Oregon Dual Rx also includes
        Part D and has separate eligibility requirements. The count excludes stand-alone drug
        plans and employer plans.
      </aside>

      <h2 className="pt-4 text-3xl font-bold text-gray-900">Deschutes County 2027 status board</h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-base">
          <thead>
            <tr className="border-b-2 border-slate-300">
              <th className="p-3">Item</th>
              <th className="p-3">Status</th>
              <th className="p-3">What that means</th>
            </tr>
          </thead>
          <tbody>
            {statusRows.map(([item, status, meaning]) => (
              <tr key={item} className="border-b border-slate-200 align-top">
                <th className="p-3 font-semibold text-gray-900">{item}</th>
                <td className="p-3 font-semibold text-blue-800">{status}</td>
                <td className="p-3">{meaning}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="pt-4 text-3xl font-bold text-gray-900">Why a carrier name is not enough</h2>
      <p>
        A carrier can offer multiple HMO, PPO, D-SNP, employer, or retiree products with different
        service areas and networks. A provider&apos;s statewide participation list also does not prove
        that a matching individual plan is sold in Bend. Verify the full plan name, contract and
        plan ID, your ZIP code, and the individual providers you use.
      </p>

      <h2 className="pt-4 text-3xl font-bold text-gray-900">What High Lakes, St. Charles and Summit say</h2>
      <ul className="list-disc space-y-3 pl-7">
        <li>
          <strong>High Lakes / Praxis:</strong> Praxis says its Oregon UnitedHealthcare Medicare
          Advantage contract ended and it will not accept that coverage in 2027. This is a provider
          network change, not an announcement that a UnitedHealthcare plan is ending. Praxis&apos;s
          statewide list for other carriers does not establish that those plans are sold in Bend.
        </li>
        <li>
          <strong>St. Charles:</strong> On October 1, 2026, PacificSource announced that its
          agreement with St. Charles Health System includes Medicare plans in 2027. Confirm your
          exact plan, facility and clinician before scheduling care.
        </li>
        <li>
          <strong>Summit Health:</strong> its public statement says it accepts Medicare, Medicare
          Advantage, and all Medicare Supplement plans, but does not provide a plan-by-plan 2027
          Deschutes County list.
        </li>
      </ul>

      <h2 className="pt-4 text-3xl font-bold text-gray-900">How to compare 2027 plans</h2>
      <ol className="list-decimal space-y-3 pl-7">
        <li>Enter your actual ZIP code in Medicare Plan Compare.</li>
        <li>Compare covered prescriptions and pharmacy pricing before extra benefits.</li>
        <li>Check St. Charles, High Lakes, Summit, specialists, labs, and imaging separately.</li>
        <li>Compare premium plus likely copays, coinsurance, and maximum out-of-pocket exposure.</li>
        <li>Read the Evidence of Coverage and provider-directory disclaimer before enrolling.</li>
      </ol>

      <p>
        Follow the{" "}
        <Link href="/2027-medicare-changes-bend" className="font-semibold text-blue-700 underline">
          2027 Bend and Oregon Medicare tracker
        </Link>{" "}
        for dated updates, or start with our{" "}
        <Link href="/medicare-deschutes-county" className="font-semibold text-blue-700 underline">
          complete Deschutes County Medicare guide
        </Link>{" "}
        and{" "}
        <Link href="/central-oregon-medicare-provider-networks" className="font-semibold text-blue-700 underline">
          Central Oregon provider-network guide
        </Link>.
      </p>
    </GuideArticle>
  );
}
