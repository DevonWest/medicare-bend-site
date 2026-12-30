import type { Metadata } from "next";
import Link from "next/link";
import GuideArticle from "@/components/GuideArticle";
import {
  HIGH_LAKES_NEW_PATIENTS,
  MEDICARE_PLAN_COMPARE,
  PRAXIS_2027_INSURANCE_UPDATE,
  PRAXIS_CLINIC_LOCATIONS,
  ST_CHARLES_INSURANCE,
} from "@/lib/guideSources";
import { siteConfig } from "@/lib/site";

const path = "/high-lakes-health-care-medicare-advantage-bend";
const title = "High Lakes Health Care & Medicare Advantage in Bend: 2027 Update";
const description =
  "Check High Lakes and Praxis Medicare participation in Bend for 2027, including the UnitedHealthcare Medicare Advantage network change in Oregon.";
const sources = [
  PRAXIS_2027_INSURANCE_UPDATE,
  PRAXIS_CLINIC_LOCATIONS,
  HIGH_LAKES_NEW_PATIENTS,
  ST_CHARLES_INSURANCE,
  MEDICARE_PLAN_COMPARE,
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

const participation = [
  ["Original Medicare", "Praxis lists Medicare Part B for 2027."],
  ["Aetna Medicare Advantage", "Listed by Praxis for Oregon in 2027."],
  ["Devoted Medicare Advantage", "Listed by Praxis for Oregon in 2027; verify whether the plan is offered at your ZIP code."],
  ["PacificSource Medicare Advantage", "Listed by Praxis for Oregon in 2027."],
  ["Regence Medicare Advantage", "Listed by Praxis for Oregon in 2027."],
  ["UnitedHealthcare Medicare Advantage", "Praxis says it will not accept this coverage in Oregon starting January 1, 2027."],
] as const;

const faqItems = [
  {
    question: "Which Medicare Advantage plans does Praxis list for Oregon in 2027?",
    answer:
      "Praxis lists Aetna, Devoted, PacificSource, and Regence Medicare Advantage for Oregon. That statewide list does not prove every product is available in Deschutes County or accepted by every High Lakes clinician.",
  },
  {
    question: "Is UnitedHealthcare Medicare Advantage accepted at High Lakes in Oregon in 2027?",
    answer:
      "Praxis says no: it will not accept UnitedHealthcare Medicare Advantage in Oregon starting January 1, 2027. This is a provider-network change, not a plan termination. Oregon commercial insurance and Washington Medicare Advantage have separate statuses. Confirm your exact plan with Praxis and the carrier.",
  },
  {
    question: "Does a High Lakes contract mean St. Charles is also in network?",
    answer:
      "No. Primary-care and hospital contracts are separate. Verify St. Charles facilities, specialists, laboratories, imaging, and other services independently.",
  },
  {
    question: "How should I confirm my High Lakes doctor before enrolling?",
    answer:
      "Check the exact 2027 plan and ID in Medicare Plan Compare, find the named clinician in the plan directory, and call the clinic with the full plan name. Save the date and confirmation details.",
  },
] as const;

export default function HighLakesMedicareAdvantagePage() {
  return (
    <GuideArticle
      path={path}
      title={title}
      description={description}
      crumb="High Lakes 2027 Network"
      published="2026-09-27"
      modified="2026-12-30"
      reviewerName="Devon West"
      sources={sources}
      articleType="NewsArticle"
      articleSection="Central Oregon Medicare provider networks"
      keywords={[
        "High Lakes Health Care Medicare Advantage",
        "Praxis Health 2027 insurance",
        "Bend Medicare provider network",
        "Deschutes County Medicare Advantage",
      ]}
      faqItems={faqItems}
      ctaHeading="Check High Lakes Before You Choose a 2027 Plan"
      ctaSubheading="Bring the exact High Lakes clinic, clinician, prescriptions, and plan name for a no-cost coverage review."
    >
      <p>
        High Lakes Health Care is part of Praxis Health, so Praxis&apos; 2027 Oregon insurance update
        is the most useful starting point for people who want to keep a High Lakes doctor. It is
        not, by itself, proof that every listed Medicare Advantage product is offered in Deschutes
        County or accepted by every clinic and clinician.
      </p>

      <aside className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-6 text-base text-amber-950">
        <strong>UnitedHealthcare status:</strong> Praxis says it will not accept UnitedHealthcare Medicare Advantage in Oregon starting January 1, 2027. This is a provider-network change, not a plan termination. Oregon commercial insurance and Washington Medicare Advantage have separate statuses.
      </aside>

      <h2 className="pt-4 text-3xl font-bold text-gray-900">What Praxis currently lists for 2027</h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-base">
          <thead>
            <tr className="border-b-2 border-slate-300">
              <th className="p-3">Coverage</th>
              <th className="p-3">Published 2027 status</th>
            </tr>
          </thead>
          <tbody>
            {participation.map(([coverage, status]) => (
              <tr key={coverage} className="border-b border-slate-200 align-top">
                <th className="p-3 font-semibold text-gray-900">{coverage}</th>
                <td className="p-3">{status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>
        Praxis&apos;s current Oregon list includes Devoted Medicare Advantage, but does not list HealthSpring Medicare Advantage. Do not assume an older carrier listing or a statewide contract establishes participation in a particular Bend plan. Always use the complete 2027 plan name and contract information.
      </p>

      <h2 className="pt-4 text-3xl font-bold text-gray-900">The three checks Bend residents need</h2>
      <ol className="list-decimal space-y-4 pl-7">
        <li>
          <strong>County availability:</strong> confirm the exact 2027 plan is actually offered at
          your Deschutes County ZIP code in Medicare Plan Compare.
        </li>
        <li>
          <strong>High Lakes participation:</strong> confirm the specific clinic and clinician are
          in that exact plan&apos;s network and accepting patients under it.
        </li>
        <li>
          <strong>Hospital participation:</strong> if you rely on St. Charles, verify the hospital,
          facility, and specialists separately. A primary-care contract does not establish the
          hospital system&apos;s network status.
        </li>
      </ol>

      <p>
        Save screenshots or confirmation numbers and repeat the check if your Annual Notice of
        Change, provider directory, or clinic notice changes. Our{" "}
        <Link href="/central-oregon-medicare-provider-networks" className="font-semibold text-blue-700 underline">
          Central Oregon provider-network guide
        </Link>{" "}
        explains the full verification process.
      </p>

      <h2 className="pt-4 text-3xl font-bold text-gray-900">Which Praxis locations are local?</h2>
      <p>
        Praxis lists High Lakes locations in Bend, Redmond, and Sisters, along with Bend specialty
        practices such as Aspen Mountain Dermatology and Endocrinology Services Northwest. Network
        status can differ across locations and clinicians, so ask about the exact place and person
        you intend to use.
      </p>
      <p>
        High Lakes also publishes a list of providers accepting new patients. That list can help
        with the first step of a search, but new-patient availability and insurance participation
        are separate questions and can change.
      </p>

      <h2 className="pt-4 text-3xl font-bold text-gray-900">What to ask on the phone</h2>
      <ul className="list-disc space-y-3 pl-7">
        <li>Do you participate in this full 2027 plan name, not just the carrier?</li>
        <li>Is my named clinician in network and accepting new or continuing patients?</li>
        <li>Are laboratory, imaging, and referral partners in the same network?</li>
        <li>Which St. Charles facilities and specialists should I verify separately?</li>
        <li>Can you give me the date, representative name, and a confirmation number?</li>
      </ul>
    </GuideArticle>
  );
}
