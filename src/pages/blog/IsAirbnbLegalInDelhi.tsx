import { BlogLayout } from "@/components/BlogLayout";
import { blogPosts } from "@/lib/blogPosts";
import { HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";

const post = blogPosts.find((p) => p.slug === "is-airbnb-legal-in-delhi")!;

const ext = "text-ember hover:underline";

const faqs = [
  {
    q: "Is Airbnb legal in Delhi?",
    a: "There is no law that bans listing a home on Airbnb in Delhi. But the legal route for running a paid stay is in flux: the 2007 B&B law has been repealed by an Act that takes effect on a date the government will notify, the new B&B policy was still a draft in the sources we found, and fresh registrations were on hold. Hosting without any registration carries risk.",
  },
  {
    q: "Can I register a bed and breakfast in Delhi right now?",
    a: "Delhi withdrew its B&B scheme in June 2026 and put fresh registrations on hold. A draft Bed and Breakfast Policy 2026 proposes online registration, but we could not find a notification of a final policy as of late December 2026. Check the Delhi Tourism Department before you apply or list.",
  },
  {
    q: "What happened to Delhi's B&B law?",
    a: "After the Malviya Nagar B&B fire on 3 June 2026 killed at least 21 people, the Delhi government withdrew the scheme. The Delhi Bed and Breakfast Establishments (Repeal) Bill, 2026 was introduced on 7 August 2026, and the Repeal Act (Act No. 8 of 2026) received the Lieutenant Governor's assent on 24 August 2026. It comes into force on a date the government notifies.",
  },
  {
    q: "How many rooms can a Delhi B&B have under the draft policy?",
    a: "The draft Bed and Breakfast Policy 2026 proposed up to eight rooms, with Gold and Silver categories and mandatory safety measures such as CCTV. It is a draft and may change. Hotels, guest houses and other commercial establishments would not qualify for B&B registration.",
  },
  {
    q: "Are guest houses different from B&Bs in Delhi?",
    a: "Yes. Guest houses and lodging houses are licensed through the municipal corporation and need fire clearance. In November 2026 the MCD barred guest houses from the fourth floor and above and required a Delhi Fire Service certificate for those in buildings 12 metres or taller.",
  },
  {
    q: "Do I need to report foreign guests in Delhi?",
    a: "Yes. Every host in India must report foreign guests on Form C within 24 hours of arrival under the Immigration and Foreigners Act 2025, in Delhi as in every other state.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const timeline = [
  { when: "Late May 2026", what: "Delhi Tourism publishes a draft Bed and Breakfast Policy 2026 for public comment." },
  { when: "3 June 2026", what: "Fire at Flourish Stay B&B, Malviya Nagar, kills at least 21 people. The property had a six-room permit." },
  { when: "June 2026", what: "Delhi withdraws its B&B scheme and puts fresh registrations on hold. Delhi Fire Service lists buildings that need fire certificates." },
  { when: "7 August 2026", what: "Repeal Bill introduced in the Delhi Assembly; passed later in August." },
  { when: "24 August 2026", what: "Delhi Bed and Breakfast Establishments (Repeal) Act, 2026 (Act No. 8 of 2026) receives the Lieutenant Governor's assent. It comes into force on a date to be notified." },
  { when: "13 to 21 November 2026", what: "MCD bars guest houses from the fourth floor and above, and requires a fire safety certificate in buildings 12 metres or taller." },
];

const status = [
  { item: "Old B&B scheme (2007 Act)", state: "Being repealed. The repeal Act takes effect on a notified date." },
  { item: "New B&B policy", state: "Draft Bed and Breakfast Policy 2026. We found no notification of a final version." },
  { item: "Fresh B&B registrations", state: "On hold since June 2026." },
  { item: "Guest houses and lodging", state: "Licensed through the MCD. New fire and floor rules from November 2026." },
  { item: "Foreign guests", state: "Form C within 24 hours. Applies everywhere in India." },
  { item: "Flats in housing societies", state: "Society rules apply on top of any registration." },
];

export default function IsAirbnbLegalInDelhi() {
  return (
    <BlogLayout
      title={post.title}
      description={post.description}
      metaTitle={post.metaTitle}
      metaDescription={post.metaDescription}
      heroImage={post.heroImage}
      heroImageAlt="Illustration of a red sandstone gateway arch in Delhi next to a small house with a closed sign and a suitcase"
      publishedDate={post.publishedDate}
      slug={post.slug}
      extraJsonLd={faqJsonLd}
    >
      <div className="space-y-6">
        <div className="rounded-2xl border border-ember/30 bg-ember/5 p-6">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Short answer:</strong> no law bans Airbnb in Delhi, but the legal route for
            running a paid stay is in transition. Delhi withdrew its Bed and Breakfast scheme after the June 2026 Malviya Nagar
            fire, the 2007 B&amp;B law has been repealed by an Act that takes effect on a notified date, and the replacement
            policy was still a draft in the sources we found. Guest houses face new fire and floor rules from November 2026.
            If you host or book in Delhi in 2027, check the current position first.
          </p>
        </div>

        <h2 className="font-display text-2xl text-foreground mt-8">Where Delhi's rules stand now</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead className="bg-card">
              <tr>
                <th className="text-left p-3 border-b border-border">Item</th>
                <th className="text-left p-3 border-b border-border">Status (as of late December 2026)</th>
              </tr>
            </thead>
            <tbody>
              {status.map((s) => (
                <tr key={s.item}>
                  <td className="p-3 border-b border-border font-medium">{s.item}</td>
                  <td className="p-3 border-b border-border text-muted-foreground">{s.state}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="font-display text-2xl text-foreground mt-8">How we got here</h2>
        <ul className="space-y-3">
          {timeline.map((t) => (
            <li key={t.when} className="rounded-xl border border-border bg-card p-4">
              <div className="text-xs uppercase tracking-wide text-ember">{t.when}</div>
              <div className="text-sm text-muted-foreground mt-1">{t.what}</div>
            </li>
          ))}
        </ul>
        <p>
          Delhi's B&amp;B law dated from 2007 and was amended in 2009 and 2021. The government had released the draft policy
          before the fire, so the overhaul was already under way. The fire made it urgent. Reports said the Malviya Nagar
          property held a permit for six rooms but was allegedly running far more, without a fire safety NOC. Read more on
          what that means for hosts in our{" "}
          <Link to="/blog/fire-safety-homestay-airbnb-hosts-india" className={ext}>
            fire safety guide
          </Link>
          .
        </p>

        <h2 className="font-display text-2xl text-foreground mt-8">What the draft B&amp;B policy proposes</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Only legally constructed residential properties would qualify. Hotels, guest houses, lodges and other commercial establishments would not.</li>
          <li>Up to eight rooms, with Gold and Silver categories.</li>
          <li>Online registration and self-certification.</li>
          <li>A Delhi Fire Service NOC with annual renewal, extinguishers and smoke or heat alarms.</li>
          <li>CCTV, guest registers and police verification.</li>
        </ul>
        <p>
          These are proposals, not rules. The final policy may differ. Do not rely on the draft to start taking guests.
        </p>

        <h2 className="font-display text-2xl text-foreground mt-8">If you want to host in Delhi</h2>
        <ol className="list-decimal pl-6 space-y-2">
          <li>Check with the Delhi Tourism Department whether registrations have reopened and under which policy.</li>
          <li>Confirm your building's fire clearance, based on its height and use, with the Delhi Fire Service.</li>
          <li>If you live in a flat, get your housing society's position in writing. See our guide to{" "}
            <Link to="/blog/airbnb-in-housing-society-india" className={ext}>
              Airbnb in a housing society
            </Link>
            .
          </li>
          <li>Set up Form C reporting for foreign guests before your first booking.</li>
          <li>Understand your tax position. See our guides to{" "}
            <Link to="/blog/gst-for-airbnb-hosts-india" className={ext}>
              GST
            </Link>{" "}
            and{" "}
            <Link to="/blog/income-tax-airbnb-hosts-india" className={ext}>
              income tax
            </Link>
            .
          </li>
        </ol>

        <h2 className="font-display text-2xl text-foreground mt-8">If you are booking in Delhi</h2>
        <p>
          Prefer listings that show a registration or licence number, avoid properties on upper floors of old guest houses with
          a single staircase, ask where the exits are, and pay through the platform. If a host cancels, see{" "}
          <Link to="/blog/host-cancelled-booking-refund-rights-india" className={ext}>
            your refund rights
          </Link>
          .
        </p>

        <p className="italic text-muted-foreground border-l-2 border-ember pl-4">
          <span className="block not-italic text-xs uppercase tracking-wide text-ember mb-1">What to watch in 2027</span>
          The notification that brings the repeal into force, and the final B&amp;B policy. Until both are public, the safest
          assumption is that registration is closed and enforcement is stricter than before.
        </p>

        <p>
          For the national picture, see{" "}
          <Link to="/blog/is-airbnb-legal-in-india" className={ext}>
            is Airbnb legal in India
          </Link>{" "}
          and the{" "}
          <Link to="/blog/homestay-registration-rules-by-state-india" className={ext}>
            rules in each state
          </Link>
          .
        </p>
        <p className="text-sm text-muted-foreground">
          Sources: Delhi Bed and Breakfast Establishments (Repeal) Bill, 2026 and Act No. 8 of 2026 (PRS Legislative Research);
          Business Standard, Business Today and The Print coverage of the B&amp;B scheme withdrawal and draft policy (May to June
          2026); Delhi Fire Service notice (PTI, 16 June 2026); MCD directions (Business Standard, Tribune, 21 November 2026).
          Rules are changing, so confirm with the relevant Delhi authority. This is general information, not legal advice.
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
