import { BlogLayout } from "@/components/BlogLayout";
import { blogPosts } from "@/lib/blogPosts";
import { HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";

const post = blogPosts.find((p) => p.slug === "income-tax-airbnb-hosts-india")!;

const ext = "text-ember hover:underline";

const faqs = [
  {
    q: "Is Airbnb or homestay income taxable in India?",
    a: "Yes. Income from letting out your property to guests is taxable. It is added to your total income and taxed at your slab rate, either as income from house property or as business income, depending on the nature and scale of what you do.",
  },
  {
    q: "Is Airbnb income house property income or business income?",
    a: "It depends on the facts. Passively letting out one property usually points to house property. Running several listings, high guest turnover or offering services such as housekeeping and meals points to business income. If you are unsure, ask a chartered accountant, because the head changes your deductions and the form you file.",
  },
  {
    q: "What is the tax year for 2026-27 income?",
    a: "The Income-tax Act, 2025 came into force on 1 April 2026 and replaced the 'previous year' and 'assessment year' with a single 'tax year'. Tax Year 2026-27 runs from 1 April 2026 to 31 March 2027, and the returns for it fall due in 2027.",
  },
  {
    q: "When is the return due for Tax Year 2026-27?",
    a: "Under the new framework, individuals filing simple returns (ITR-1 and ITR-2) have until 31 July 2027, and non-audit business or professional taxpayers have until 31 August 2027. Audit cases get later dates. Check the notified dates before you file.",
  },
  {
    q: "Is the 0.1% TDS an extra tax?",
    a: "No. It is tax deducted in advance on your behalf. It shows in your tax statements (Form 26AS and the Annual Information Statement) and you claim it as credit when you file your return. Since 1 April 2026 the provision is section 393(1) of the Income-tax Act, 2025, which replaced section 194-O.",
  },
  {
    q: "Do I pay GST as well as income tax?",
    a: "They are separate. GST is charged on the stay and depends on your nightly rate and registration threshold. Income tax is charged on your income from hosting. See our GST guide for the 5% and 18% rules.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const compare = [
  { row: "Typical fit", house: "Passive letting of one property", biz: "Several listings, frequent turnover or services like meals and housekeeping" },
  { row: "Deductions", house: "A fixed standard deduction on net annual value, no depreciation", biz: "Actual business expenses and depreciation, with records" },
  { row: "Records needed", house: "Rent received, municipal taxes, interest on a home loan", biz: "Full books: income, expenses, payouts, invoices" },
  { row: "Return form", house: "Often ITR-1 or ITR-2, if you qualify", biz: "Generally ITR-3" },
  { row: "Audit", house: "Rare", biz: "Possible, above the prescribed limits" },
];

const steps = [
  "Decide the head of income with your CA before the tax year ends, not at filing time.",
  "Keep every platform payout statement, and report the full amount received, not just the net payout after fees.",
  "Download Form 26AS and your Annual Information Statement (AIS) each quarter and match the TDS and income shown.",
  "Pay advance tax in instalments if your estimated tax for the year is above the threshold: 15 June, 15 September, 15 December and 15 March.",
  "Keep invoices for repairs, cleaning, furnishings and utilities, and note which are for the rental.",
  "File by the due date with the right form, and claim the TDS as credit.",
];

export default function IncomeTaxAirbnbHostsIndia() {
  return (
    <BlogLayout
      title={post.title}
      description={post.description}
      metaTitle={post.metaTitle}
      metaDescription={post.metaDescription}
      heroImage={post.heroImage}
      heroImageAlt="Illustration of a calculator, a tax form and a small house on a desk with a rupee coin"
      publishedDate={post.publishedDate}
      slug={post.slug}
      extraJsonLd={faqJsonLd}
    >
      <div className="space-y-6">
        <div className="rounded-2xl border border-ember/30 bg-ember/5 p-6">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Quick answer:</strong> income from hosting on Airbnb, Wayzyy or any other
            platform is taxable in India. It is taxed either as income from house property or as business income, depending on
            the nature and scale of your activity. Since 1 April 2026 the Income-tax Act, 2025 applies, with a single "tax
            year", and the first returns under it fall due in 2027. The platform deducts 0.1% TDS on the gross amount, which
            you claim as credit. This guide explains each step in plain terms.
          </p>
        </div>

        <h2 className="font-display text-2xl text-foreground mt-8">What changed on 1 April 2026</h2>
        <p>
          The Income-tax Act, 2025 replaced the 1961 Act from 1 April 2026. It did not change tax rates or slabs. The main
          change for taxpayers is terminology: the two-year "previous year" and "assessment year" are replaced by one{" "}
          <strong>tax year</strong>. Income from 1 April 2026 to 31 March 2027 is Tax Year 2026-27. Income up to 31 March 2026
          was still reported under the old Act in returns filed by July 2026.
        </p>
        <p>
          Return due dates under the new Act are 31 July for individuals filing simple returns (ITR-1, ITR-2) and 31 August
          for non-audit business or professional taxpayers. Revised returns can be filed for longer than before. For hosts,
          this means your 2027 return covers your hosting income from April 2026 onward.
        </p>

        <h2 className="font-display text-2xl text-foreground mt-8">House property or business income?</h2>
        <p>
          This is the question that decides your deductions and your form. The law looks at the nature and scale of the
          activity, not your intention. As a rough guide, tax professionals treat passive letting of a property as house
          property income and an active, service-led operation as business income.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead className="bg-card">
              <tr>
                <th className="text-left p-3 border-b border-border"></th>
                <th className="text-left p-3 border-b border-border">House property</th>
                <th className="text-left p-3 border-b border-border">Business income</th>
              </tr>
            </thead>
            <tbody>
              {compare.map((c) => (
                <tr key={c.row}>
                  <td className="p-3 border-b border-border font-medium whitespace-nowrap">{c.row}</td>
                  <td className="p-3 border-b border-border text-muted-foreground">{c.house}</td>
                  <td className="p-3 border-b border-border text-muted-foreground">{c.biz}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Business income allows actual expenses and depreciation, but it needs proper books. House property income is
          simpler but limits deductions. Many hosts with one flat are treated as house property; hosts with several villas, a
          caretaker and guest services usually look like a business. Ask a CA to confirm, and keep the classification
          consistent from year to year.
        </p>

        <h2 className="font-display text-2xl text-foreground mt-8">How TDS fits in</h2>
        <p>
          Platforms that act as e-commerce operators deduct <strong>0.1% TDS</strong> on the gross amount credited to a host.
          It was section 194-O; from 1 April 2026 it is section 393(1) of the Income-tax Act, 2025. A resident individual or
          HUF host who has furnished a PAN or Aadhaar and whose gross receipts through the platform stay at or below ₹5 lakh in
          the year is exempt from this deduction. Without a PAN or Aadhaar, the rate is higher, at 5%.
        </p>
        <p>
          Worked example: if a platform credits you ₹1,00,000 for bookings in a month before any commission, it deducts ₹100.
          You report the full ₹1,00,000 as receipts, and claim the ₹100 as TDS credit against your tax when you file. The
          deduction is not an additional tax. Our{" "}
          <Link to="/blog/gst-for-airbnb-hosts-india" className={ext}>
            GST guide for hosts
          </Link>{" "}
          covers the separate GST rules.
        </p>

        <h2 className="font-display text-2xl text-foreground mt-8">A yearly routine for hosts</h2>
        <ol className="list-decimal pl-6 space-y-2">
          {steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>

        <h2 className="font-display text-2xl text-foreground mt-8">Common mistakes</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Reporting only the net payout.</strong> Platform fees are an expense, not a reduction in income. Report
            gross receipts and claim eligible costs.
          </li>
          <li>
            <strong>Ignoring the AIS.</strong> Platform-reported payments appear in your tax statements, and a mismatch with
            your return can lead to a notice.
          </li>
          <li>
            <strong>Skipping advance tax.</strong> If your estimated tax is above the threshold, interest applies for missed
            instalments.
          </li>
          <li>
            <strong>Wrong form.</strong> Business income cannot go in a house-property form. Choose the form after you choose
            the head.
          </li>
          <li>
            <strong>Mixing GST and income tax.</strong> A ₹20 lakh GST registration threshold does not mean income below
            that is tax-free. See{" "}
            <Link to="/blog/airbnb-hosting-india-2027-checklist" className={ext}>
              our 2027 hosting checklist
            </Link>
            .
          </li>
        </ul>

        <p className="italic text-muted-foreground border-l-2 border-ember pl-4">
          <span className="block not-italic text-xs uppercase tracking-wide text-ember mb-1">What to do this month</span>
          Open your Form 26AS or AIS, add up your hosting payouts for April to December 2026, and compare them with your own
          records. Fixing a mismatch in December is far easier than fixing it in July.
        </p>

        <p>
          How much you might earn is a separate question; see{" "}
          <Link to="/blog/how-much-do-airbnb-hosts-earn-india" className={ext}>
            how much Airbnb hosts earn in India
          </Link>
          .
        </p>
        <p className="text-sm text-muted-foreground">
          Sources: Income Tax Department material on the Income-tax Act, 2025 and section 393 (incometaxindia.gov.in); Business
          Today and other coverage of the new return dates (March 2026); CA commentary on house property versus business income.
          This is general information, not tax advice. Your facts decide your treatment, so confirm with a chartered accountant.
        </p>
      </div>

      <div className="border-t border-border mt-16 pt-12">
        <h3 className="font-display text-2xl text-foreground mb-6 flex items-center gap-2">
          <HelpCircle className="w-6 h-6 text-ember" />
          Frequently Asked Questions
        </h3>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group border border-border rounded-xl bg-card overflow-hidden transition-all duration-200"
            >
              <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden w-full text-left px-6 py-4 flex items-center justify-between font-display text-foreground hover:bg-muted/50 transition-colors">
                <span>{faq.q}</span>
                <span className="text-muted-foreground font-light text-xl group-open:hidden">+</span>
                <span className="text-muted-foreground font-light text-xl hidden group-open:inline">−</span>
              </summary>
              <div className="px-6 pb-5 text-muted-foreground border-t border-border/50 pt-4 text-sm leading-relaxed">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </BlogLayout>
  );
}
