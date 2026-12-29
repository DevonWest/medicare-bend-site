import type { Metadata } from "next";
import Link from "next/link";
import GuideArticle from "@/components/GuideArticle";
import {
  MEDICARE_OPEN_ENROLLMENT,
  PROVIDENCE_COVERAGE_TRANSITION,
  PROVIDENCE_MEDIGAP_TERMINATION,
  PHIP_PROVIDENCE_EXIT,
  PHIP_OUTSIDE_ENROLLMENT,
  ST_CHARLES_INSURANCE,
} from "@/lib/guideSources";
import { siteConfig } from "@/lib/site";

const path = "/providence-medicare-advantage-ending-oregon";
const title = "Providence Medicare Advantage Ending in Oregon for 2027";
const description =
  "Providence Medicare Advantage ends December 31, 2026; Medigap ends March 31, 2027. Review Central Oregon coverage options and PHIP deadlines.";
const sources = [
  PROVIDENCE_COVERAGE_TRANSITION,
  PROVIDENCE_MEDIGAP_TERMINATION,
  PHIP_PROVIDENCE_EXIT,
  PHIP_OUTSIDE_ENROLLMENT,
  ST_CHARLES_INSURANCE,
  MEDICARE_OPEN_ENROLLMENT,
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

const faqItems = [
  {
    question: "When does current Providence Medicare Advantage coverage end?",
    answer:
      "Providence says current Medicare Advantage coverage continues through December 31, 2026, and its Medicare Advantage plans will not be offered for 2027. Members should follow their official notice and keep paying required premiums through the coverage end date.",
  },
  {
    question: "Are Providence Medicare Supplement policies also ending?",
    answer:
      "Yes. Providence Medicare Supplement coverage ends March 31, 2027. Arrange an April 1 start with another insurer to avoid a gap in supplemental coverage. Providence identifies June 2, 2027 as the guaranteed-issue deadline for an eligible replacement policy. Original Medicare continues if you remain enrolled, and an existing standalone Part D plan is not ended by the supplement termination. Loss of a Medigap policy alone does not create a Medicare Advantage or Part D special election period.",
  },
  {
    question: "What if I was moved from PHIP Providence Medicare Advantage to PHIP UnitedHealthcare?",
    answer:
      "If you want to leave the PERS Health Insurance Program (PHIP), its notice lists December 31, 2026 as the deadline for the disenrollment form, January 31, 2027 for the applicable Medicare Advantage or Part D special election period, and March 4, 2027 for eligible Medigap guaranteed issue. Contact PHIP at 800-768-7377 before enrolling outside PHIP; doing so can end your PHIP coverage, including optional dental, and restrict re-enrollment. If a deadline has passed, ask PHIP about your specific situation.",
  },
  {
    question: "Does the insurance exit mean Providence hospitals or clinics are closing?",
    answer:
      "No. A health-plan product ending is different from a medical facility or practice closing. Provider access under replacement coverage still needs to be checked separately.",
  },
  {
    question: "What should an affected member compare for 2027?",
    answer:
      "Compare the official choices at the permanent address using every doctor, facility, prescription, pharmacy, planned procedure, travel need, premium, medical cost, and annual financial limit.",
  },
  {
    question: "Do Central Oregon residents face the same situation as the rest of Oregon?",
    answer:
      "Not necessarily. St. Charles already reported that Providence Medicare Advantage was no longer offered in Central Oregon beginning in 2026, so the 2027 statewide withdrawal can affect residents differently by location and prior coverage.",
  },
] as const;

export default function ProvidenceMedicareAdvantageOregonPage() {
  return (
    <GuideArticle
      path={path}
      title={title}
      description={description}
      crumb="Providence 2027 Exit"
      published="2026-09-27"
      modified="2026-12-28"
      sources={sources}
      articleType="NewsArticle"
      articleSection="Oregon Medicare Advantage market changes"
      keywords={[
        "Providence Medicare Advantage ending Oregon",
        "Providence Medicare Advantage 2027",
        "Oregon Medicare plan nonrenewal",
        "Central Oregon Medicare Advantage",
      ]}
      faqItems={faqItems}
      ctaHeading="Prepare for Your 2027 Medicare Review"
      ctaSubheading="Bring your coverage notice, doctors, prescriptions, and pharmacies before choosing replacement coverage."
    >
      <p>
        Providence Health Plan has confirmed through a September 9, 2026 producer communication reviewed by our
        agency that CMS approved withdrawal of its 2027 Medicare Advantage bid. Current Providence
        Medicare Advantage coverage continues through December 31, 2026, and those plans will not
        be offered in 2027.
      </p>

      <aside className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-6 text-base text-amber-950">
        <strong>Central Oregon context:</strong> St. Charles already says Providence Medicare
        Advantage is no longer offered in Central Oregon beginning in 2026. The broader 2027 exit
        may therefore affect Oregon residents differently depending on where they live or whether
        they recently moved.
      </aside>

      <h2 className="pt-4 text-3xl font-bold text-gray-900">What is confirmed</h2>
      <ul className="list-disc space-y-3 pl-7">
        <li>Current Providence Medicare Advantage member coverage continues through December 31, 2026.</li>
        <li>Providence Medicare Advantage operations end after 2026 and the plans will not be offered for 2027.</li>
        <li>
          Providence Medicare Supplement (Medigap) policies end March 31, 2027, not December 31, 2026.
          Providence identifies June 2, 2027 as the guaranteed-issue deadline for eligible replacement
          policies with comparable or fewer benefits. Arrange replacement supplemental coverage to
          start April 1, 2027 to avoid a gap.
        </li>
        <li>The insurance change does not mean Providence hospitals, clinics, or medical practices are closing.</li>
      </ul>

      <h2 className="pt-4 text-3xl font-bold text-gray-900">What Bend residents should not assume</h2>
      <p>
        Check which type of coverage the notice concerns: Medicare Advantage, Medicare Supplement,
        individual and family insurance, or employer or retiree benefits. These end dates and
        enrollment rights are not interchangeable. A replacement plan does not automatically
        include your providers.
      </p>

      <h2 className="pt-4 text-3xl font-bold text-gray-900">Providence Medicare Supplement members</h2>
      <p>
        If your Medigap policy ends and you stay enrolled in Original Medicare, you still have
        Original Medicare but will no longer have that supplemental coverage beginning April 1.
        A separate Part D prescription plan is not terminated just because your Medigap policy
        ends. Check your notice and apply early for a replacement supplement if you qualify for
        guaranteed issue. The Medigap termination itself does not create a special election
        period for Medicare Advantage or Part D; other qualifying events have their own rules.
      </p>

      <section className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-6 text-base text-amber-950">
        <h2 className="text-2xl font-bold">Separate deadlines for Oregon PERS retirees in PHIP</h2>
        <p className="mt-3">
          This applies specifically to former PHIP Providence Medicare Advantage members who were
          moved to the PHIP UnitedHealthcare Medicare Advantage PPO and want coverage outside PHIP.
          According to the PERS Health Insurance Program notice:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-6">
          <li><strong>December 31, 2026:</strong> Deadline to submit PHIP’s disenrollment form.</li>
          <li><strong>January 31, 2027:</strong> End of the special election period for these members to enroll in another Medicare Advantage or standalone Part D plan.</li>
          <li><strong>March 4, 2027:</strong> Last day of the stated guaranteed-issue period for qualifying Medigap coverage.</li>
        </ul>
        <p className="mt-3">
          PHIP warns that processing may delay the start of replacement Medicare Advantage coverage;
          Original Medicare remains in effect during a gap if you remain enrolled. If you leave PHIP
          without new coverage in place, confirm prescription coverage separately. Plan changes to the
          PHIP Moda Health Supplement are processed internally and are not subject to these outside-PHIP
          instructions. If a deadline has already passed, contact PHIP about your individual situation
          rather than assuming a late request will be accepted.
        </p>
        <p className="mt-3">
          Before enrolling in outside Medicare Advantage or Part D, contact PHIP at{" "}
          <a className="font-semibold underline" href="tel:8007687377">800-768-7377</a>.
          PHIP warns that outside enrollment terminates PHIP coverage, including optional dental, and
          returning generally requires a new enrollment opportunity. Review the{" "}
          <a className="font-semibold underline" href={PHIP_PROVIDENCE_EXIT.href}>PHIP enrollment notice</a>
          {" "}and{" "}
          <a className="font-semibold underline" href={PHIP_OUTSIDE_ENROLLMENT.href}>Part D coverage warning</a>
          {" "}before changing coverage. These PHIP dates are not the general election deadlines for
          every Providence member.
        </p>
      </section>

      <h2 className="pt-4 text-3xl font-bold text-gray-900">If you receive a non-renewal notice</h2>
      <ol className="list-decimal space-y-4 pl-7">
        <li><strong>Keep the notice.</strong> It documents the coverage type, end date, and instructions that apply to you.</li>
        <li><strong>Do not cancel early.</strong> Current coverage remains in place through the stated end date if premiums and eligibility requirements are met.</li>
        <li><strong>List your care.</strong> Include every doctor, clinic, hospital, prescription, pharmacy, and planned procedure.</li>
        <li><strong>Compare official 2027 options.</strong> Review the full plan, not just the carrier or monthly premium.</li>
        <li><strong>Confirm the effective date.</strong> The annual Medicare enrollment period for January 1 coverage ended December 7, 2026. If your plan is ending and you have not selected coverage, check your notice and ask Medicare or your licensed agent about the applicable enrollment rights and start date.</li>
      </ol>

      <h2 className="pt-4 text-3xl font-bold text-gray-900">Build a replacement review around continuity of care</h2>
      <p>
        Start with the care you cannot easily replace. Write down the full names of your primary-care
        clinician, specialists, hospital, laboratory, imaging center, infusion or therapy location,
        durable-medical-equipment supplier, and any procedure already scheduled for 2027. Then check
        each item under the exact replacement plan—not only the carrier name.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-base">
          <thead>
            <tr className="border-b-2 border-slate-300">
              <th className="p-3">Review area</th>
              <th className="p-3">What to confirm for 2027</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-200 align-top">
              <th className="p-3 font-semibold text-gray-900">Medical providers</th>
              <td className="p-3">Every clinician, facility, referral rule, and prior authorization—not just a health-system name.</td>
            </tr>
            <tr className="border-b border-slate-200 align-top">
              <th className="p-3 font-semibold text-gray-900">Prescriptions</th>
              <td className="p-3">Formulary status, tier, restrictions, preferred pharmacies, and estimated annual cost.</td>
            </tr>
            <tr className="border-b border-slate-200 align-top">
              <th className="p-3 font-semibold text-gray-900">Total cost</th>
              <td className="p-3">Premium plus likely copays, coinsurance, deductibles, drug costs, and maximum out-of-pocket exposure.</td>
            </tr>
            <tr className="border-b border-slate-200 align-top">
              <th className="p-3 font-semibold text-gray-900">Travel and residence</th>
              <td className="p-3">Routine out-of-area access, emergency rules, seasonal residence, and the correct county service area.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="pt-4 text-3xl font-bold text-gray-900">Avoid a January disruption</h2>
      <ul className="list-disc space-y-3 pl-7">
        <li>Refill important prescriptions with enough time to resolve formulary or pharmacy questions.</li>
        <li>Ask providers which full 2027 plan names they expect to participate in, then verify with the plan.</li>
        <li>Check scheduled procedures and any authorization that may need to be submitted under new coverage.</li>
        <li>Keep the non-renewal notice, enrollment confirmation, and notes from provider and plan calls.</li>
        <li>Confirm the new effective date before presenting the new member card in January.</li>
      </ul>

      <p>
        Use our{" "}
        <Link href="/medicare-plan-review-bend" className="font-semibold text-blue-700 underline">
          annual Medicare plan review checklist
        </Link>{" "}
        and{" "}
        <Link href="/central-oregon-medicare-provider-networks" className="font-semibold text-blue-700 underline">
          Central Oregon provider-network guide
        </Link>{" "}
        to organize those checks.
      </p>

      <section className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
        <h2 className="text-2xl font-bold text-gray-900">Moved to Bend with Providence coverage?</h2>
        <p className="mt-3 text-base">
          Medicare Advantage availability is county-specific. A move can create a Special
          Enrollment Period and can change the plans and networks available to you. See our{" "}
          <Link href="/moving-to-bend-medicare" className="font-semibold text-blue-700 underline">
            moving to Bend with Medicare guide
          </Link>.
        </p>
      </section>

      <p>
        We will add new confirmed plan information to the{" "}
        <Link href="/2027-medicare-changes-bend" className="font-semibold text-blue-700 underline">
          2027 Bend Medicare changes tracker
        </Link>{" "}
        when they are confirmed in official sources.
      </p>
    </GuideArticle>
  );
}
