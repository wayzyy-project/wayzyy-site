import { BlogLayout } from "@/components/BlogLayout";
import { blogPosts } from "@/lib/blogPosts";
import { HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";

const post = blogPosts.find((p) => p.slug === "fire-safety-homestay-airbnb-hosts-india")!;

const ext = "text-ember hover:underline";

const faqs = [
  {
    q: "Do homestays and Airbnb listings need a fire NOC in India?",
    a: "There is no single national rule. It depends on your state, your city and the size of the building. Delhi, for example, requires a fire safety certificate for hotels and guest houses over 12 metres high or with four or more storeys, and for ordinary residential buildings over 15 metres or five or more storeys. Smaller buildings may fall below those thresholds, but they still need basic fire protection. Check with your state fire service and your state tourism department.",
  },
  {
    q: "Does a flat in a housing society need a fire certificate to host guests?",
    a: "The building's own fire clearance usually matters more than the flat. High-rise societies already come under fire rules based on height. If you host guests, your state homestay registration may also ask for safety compliance, and your society can add its own conditions. Ask your society committee and your state tourism department before you list.",
  },
  {
    q: "What happened at the Malviya Nagar B&B fire?",
    a: "On 3 June 2026, a fire at the Flourish Stay bed and breakfast in Malviya Nagar, Delhi, killed at least 21 people. Reports said the property had a permit for six rooms but was allegedly running around 24 or 25, including basement rooms, without a fire safety NOC, and had limited exits. Delhi withdrew its B&B scheme days later.",
  },
  {
    q: "What are the fire safety basics every host should have?",
    a: "Working smoke alarms, serviced fire extinguishers, clear and unlocked exits, no sealed or blocked windows in guest rooms, safe electrical wiring, and only as many rooms in use as you are registered for. These are good practice and match what regulators have been checking, but your state's rules set the legal minimum.",
  },
  {
    q: "Can guests check a property's fire safety before booking?",
    a: "Partly. Look for a registration number on the listing, ask the host where the exits and extinguishers are, check that the number of rooms matches the registration, and avoid properties that don't answer. The host should be able to describe their fire safety setup in a message.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const thresholds = [
  { type: "Hotels and guest houses", rule: "Over 12 m high, or 4 or more storeys (including mezzanine or stilt floors above ground)" },
  { type: "Other residential and business buildings", rule: "Over 15 m high, or 5 or more storeys" },
  { type: "Basements", rule: "Basements with two or more levels" },
];

const checklist = [
  "Smoke alarms in every bedroom and corridor, tested before each guest stays",
  "At least one serviced fire extinguisher on each floor, with the service date visible",
  "Exits that stay unlocked and unblocked during a stay, including gates and grilles",
  "No sealed or permanently blocked windows in guest rooms",
  "No spare LPG cylinders kept beyond what your kitchen needs and the rules allow",
  "Electrical wiring and appliances checked, with no overloaded extension boards",
  "A simple exit map and emergency numbers (fire 101, national emergency 112) in each room",
  "Only the rooms you are registered for in use, nothing extra in basements or attics",
];

export default function FireSafetyHomestayHostsIndia() {
  return (
    <BlogLayout
      title={post.title}
      description={post.description}
      metaTitle={post.metaTitle}
      metaDescription={post.metaDescription}
      heroImage={post.heroImage}
      heroImageAlt="Illustration of a small guest house with a red fire extinguisher, a smoke alarm on the wall and a green exit sign above an open door"
      publishedDate={post.publishedDate}
      slug={post.slug}
      extraJsonLd={faqJsonLd}
    >
      <div className="space-y-6">
        <div className="rounded-2xl border border-ember/30 bg-ember/5 p-6">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Quick answer:</strong> India has no single fire-safety licence for homestays or
            Airbnb hosts. The rules come from your state fire service, your city's building bye-laws and your state homestay
            scheme, and they mostly depend on building height and the number of rooms. After the June 2026 Malviya Nagar fire,
            which killed at least 21 people, Delhi tightened its rules for guest houses and drafted stricter ones for B&amp;Bs,
            and other states have started inspecting homestays. Here is what has changed and what to put in place.
          </p>
        </div>

        <h2 className="font-display text-2xl text-foreground mt-8">What happened at Malviya Nagar</h2>
        <p>
          On 3 June 2026, a fire broke out early in the morning at the Flourish Stay B&amp;B in Malviya Nagar, South Delhi.
          At least 21 people died, and later reports gave higher figures. According to news reports, the property held a
          permit for six rooms under Delhi's B&amp;B scheme but was allegedly running about 24 or 25 rooms, including in the
          basement. It had no fire safety NOC, a single main exit and, according to reports, sealed windows and unauthorised
          gas cylinders. Police registered a case of culpable homicide, and Delhi withdrew its B&amp;B scheme within days.
        </p>
        <p>
          The lessons for any host are plain: fire safety fails when rooms exceed what the building and the permit allow, when
          exits are blocked, and when nobody checks. Our guide to{" "}
          <Link to="/blog/is-airbnb-legal-in-delhi" className={ext}>
            Airbnb and B&amp;B rules in Delhi
          </Link>{" "}
          covers the legal side.
        </p>

        <h2 className="font-display text-2xl text-foreground mt-8">When a fire safety certificate is required (Delhi example)</h2>
        <p>
          A Delhi Fire Service notice reported in June 2026 lists the buildings that need a fire safety certificate. The
          thresholds relevant to hosts are below. Other states have their own thresholds, so use this as an example of how the
          rules work, not as a national rule.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead className="bg-card">
              <tr>
                <th className="text-left p-3 border-b border-border">Building type</th>
                <th className="text-left p-3 border-b border-border">Fire safety certificate needed when</th>
              </tr>
            </thead>
            <tbody>
              {thresholds.map((t) => (
                <tr key={t.type}>
                  <td className="p-3 border-b border-border font-medium">{t.type}</td>
                  <td className="p-3 border-b border-border text-muted-foreground">{t.rule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Owners without a certificate apply to the Delhi Fire Service, and expired certificates can be renewed through its
          portal. The Delhi Fire Service (Amendment) Rules, 2025 also let owners appoint certified fire safety auditors from
          a list on the Service's portal and introduce an automated continuous monitoring system for firefighting
          equipment.
        </p>

        <h2 className="font-display text-2xl text-foreground mt-8">New orders since the fire</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Delhi's municipal corporation (MCD)</strong> issued directions, reported on 21 November 2026, barring
            guest houses from operating on the fourth floor or above and requiring a valid fire safety certificate for guest
            houses in buildings 12 metres or taller. Buildings under 12 metres are exempt from the certificate but must still
            have unobstructed exits and working extinguishers. Operating without a valid certificate is treated as a serious
            safety violation. One senior official reportedly said the certificate should apply to all guest houses
            regardless of height, so check the current position with the MCD.
          </li>
          <li>
            <strong>Delhi's draft B&amp;B Policy 2026</strong> proposed a Delhi Fire Service NOC with annual renewal,
            extinguishers and smoke or heat alarms for B&amp;Bs. It is a draft, and the old B&amp;B law has been repealed (see
            our{" "}
            <Link to="/blog/is-airbnb-legal-in-delhi" className={ext}>
              Delhi guide
            </Link>
            ).
          </li>
          <li>
            <strong>Dehradun</strong> cancelled 103 homestay registrations in May 2026 after inspecting 153 properties.
            Inspectors found owners running them as hotels, overfilling rooms, and in some cases without fire safety or food
            licences.
          </li>
          <li>
            <strong>Karnataka's High Court</strong> asked the state in June 2026 to frame a fuller homestay policy and
            suggested a framework that includes fire safety, food safety and guest ID checks.
          </li>
        </ul>

        <h2 className="font-display text-2xl text-foreground mt-8">A fire safety checklist for hosts</h2>
        <p>
          This is good practice, not the legal minimum. It reflects what regulators have been checking, and it is cheap
          compared with the cost of a fire.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          {checklist.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>

        <p className="italic text-muted-foreground border-l-2 border-ember pl-4">
          <span className="block not-italic text-xs uppercase tracking-wide text-ember mb-1">The one rule that matters</span>
          Never let guests sleep in more rooms than your registration and building allow. Overcrowding, not paperwork, is what
          turned a six-room permit into a 21-death fire.
        </p>

        <h2 className="font-display text-2xl text-foreground mt-8">How guests can check</h2>
        <p>
          Before you book, look for a state registration number on the listing, ask the host where the exits and
          extinguishers are, and check that the number of rooms matches what's registered. Avoid basement rooms with one
          staircase. In Goa, the{" "}
          <Link to="/blog/goa-airbnb-registration-rules" className={ext}>
            registration number must appear on the listing
          </Link>
          , and our guide to{" "}
          <Link to="/blog/how-to-book-verified-stay-in-goa" className={ext}>
            booking a verified stay
          </Link>{" "}
          explains what else to check.
        </p>

        <p>
          Hosting rules differ by state. See{" "}
          <Link to="/blog/homestay-registration-rules-by-state-india" className={ext}>
            the rules in each state
          </Link>{" "}
          and our{" "}
          <Link to="/blog/airbnb-hosting-india-2027-checklist" className={ext}>
            2027 hosting checklist
          </Link>
          .
        </p>
        <p className="text-sm text-muted-foreground">
          Sources: news reports on the Malviya Nagar fire (The Print, Business Today, The Week, The Wire, June 2026); Delhi Fire
          Service notice (PTI, 16 June 2026); MCD directions (Business Standard, Tribune, 21 November 2026); Delhi draft B&amp;B
          Policy 2026. This is general information, not legal advice. Fire rules vary by state and building, so confirm with
          your local fire service.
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
