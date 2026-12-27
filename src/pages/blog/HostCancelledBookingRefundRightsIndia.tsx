import { BlogLayout } from "@/components/BlogLayout";
import { blogPosts } from "@/lib/blogPosts";
import { HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";

const post = blogPosts.find((p) => p.slug === "host-cancelled-booking-refund-rights-india")!;

const ext = "text-ember hover:underline";

const faqs = [
  {
    q: "What can I do if a host cancels my booking in India?",
    a: "First, ask the platform to record it as a host cancellation and refund you in full through its resolution process. If that fails, write to the platform's grievance officer, call the National Consumer Helpline on 1915, and if needed file a complaint with the District Consumer Disputes Redressal Commission. Keep screenshots of the listing, your confirmation and every message.",
  },
  {
    q: "Is the platform or the host responsible for the refund?",
    a: "Both can be. Consumer commissions have held the platform liable when it took your money and then failed to refund it or cancelled a confirmed booking, because it provided a paid service. The host is also responsible for honouring the booking. Complain against the platform and the host together.",
  },
  {
    q: "Can I take Airbnb to consumer court in India?",
    a: "Yes. In an order dated 30 June 2026, the District Consumer Disputes Redressal Commission-II, Chandigarh, held Airbnb India liable for failing to refund a cancelled booking and ordered a refund of ₹60,326.44 with 9% interest plus ₹10,000 compensation and costs. A Delhi State Commission has also held Airbnb India liable for cancelling a confirmed booking days before the stay. These are individual orders, not binding on every case.",
  },
  {
    q: "How long does a platform have to respond to a complaint?",
    a: "Under the Consumer Protection (E-Commerce) Rules, 2020, the platform's grievance officer must acknowledge your complaint within 48 hours and resolve it within one month of receiving it.",
  },
  {
    q: "What is the National Consumer Helpline 1915?",
    a: "It is the Government of India's pre-litigation helpline for consumer complaints, available in several languages. It contacts the company on your behalf. From 1 January 2027, an amendment notified on 9 September 2026 makes it mandatory for e-commerce entities to integrate with it.",
  },
  {
    q: "Do the 2026 e-commerce rule changes cover homestay bookings?",
    a: "The amendment applies to e-commerce entities and marketplace e-commerce entities, and the published summaries don't say whether accommodation marketplaces are specifically covered. Treat it as a stronger grievance route, and check the notified text for your platform.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const steps = [
  { name: "Save the evidence", text: "Screenshot the listing, your booking confirmation, the payment receipt and every message with the host. Do this before you do anything else." },
  { name: "Use the platform's resolution process", text: "Ask the platform to record the booking as cancelled by the host and refund you in full. Do not agree to a rebooking credit unless you want one." },
  { name: "Write to the grievance officer", text: "Email the platform's grievance officer, whose details must be displayed on the platform. They must acknowledge within 48 hours and resolve within one month." },
  { name: "Call the National Consumer Helpline", text: "Call 1915 or register a complaint on the helpline's portal. It takes the complaint to the company at the pre-litigation stage." },
  { name: "File a consumer complaint", text: "If the refund still doesn't come, file a complaint with the District Consumer Disputes Redressal Commission online through the e-Daakhil or e-Jagriti portal. Complaints can be filed where you live." },
];

const howToJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to claim a refund when a host cancels your booking in India",
  step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })),
};

export default function HostCancelledBookingRefundRightsIndia() {
  return (
    <BlogLayout
      title={post.title}
      description={post.description}
      metaTitle={post.metaTitle}
      metaDescription={post.metaDescription}
      heroImage={post.heroImage}
      heroImageAlt="Illustration of a phone showing a cancelled booking with a refund arrow returning a rupee coin, next to a shield"
      publishedDate={post.publishedDate}
      slug={post.slug}
      extraJsonLd={[faqJsonLd, howToJsonLd]}
    >
      <div className="space-y-6">
        <div className="rounded-2xl border border-ember/30 bg-ember/5 p-6">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Quick answer:</strong> if a host cancels a confirmed booking in India, or a
            platform takes your money and doesn't refund it, you have a clear escalation path: the platform's resolution
            process, then its grievance officer (which must acknowledge in 48 hours and resolve within a month), then the
            National Consumer Helpline on 1915, then a consumer commission. In June 2026 a Chandigarh commission ordered Airbnb
            India to refund a guest with 9% interest and compensation. Here are the steps in order.
          </p>
        </div>

        <h2 className="font-display text-2xl text-foreground mt-8">Step by step: how to claim your refund</h2>
        <ol className="list-decimal pl-6 space-y-3">
          {steps.map((s) => (
            <li key={s.name}>
              <strong>{s.name}.</strong> {s.text}
            </li>
          ))}
        </ol>

        <h2 className="font-display text-2xl text-foreground mt-8">What the law says</h2>
        <p>
          The <strong>Consumer Protection Act, 2019</strong> treats a person who pays for a service through a platform as a
          consumer, and a failure to deliver or refund as a possible "deficiency in service" or unfair trade practice.
          Platforms are also covered by the <strong>Consumer Protection (E-Commerce) Rules, 2020</strong>, which require every
          e-commerce entity to appoint a grievance officer, display the officer's details and acknowledge complaints within 48
          hours and resolve them within one month. Summaries of the Rules also say an e-commerce entity can't impose
          cancellation charges on a consumer who cancels after confirming, unless it bears similar charges when it cancels
          unilaterally. Read the rule text for the exact wording. The Rules do not cover an individual acting in a personal
          capacity, so a private host is dealt with through the platform or directly.
        </p>

        <h2 className="font-display text-2xl text-foreground mt-8">Recent cases</h2>
        <ul className="list-disc pl-6 space-y-3">
          <li>
            <strong>Chandigarh, order dated 30 June 2026 (Tanya Walia v. Airbnb India).</strong> A guest paid ₹60,326 for a
            London property and cancelled for personal reasons. Airbnb's support acknowledged her entitlement to a refund and
            repeatedly said it would be processed, but it never was. The District Commission-II held that this was a
            deficiency in service and an unfair trade practice. It ordered a refund of ₹60,326.44 with 9% annual interest from
            the date of the complaint, ₹10,000 compensation and costs. Airbnb did not appear.
          </li>
          <li>
            <strong>Delhi State Commission.</strong> The Commission held Airbnb India liable for cancelling a confirmed
            booking four days before the stay, saying the platform facilitated the transaction for Indian customers and was
            responsible for the deficiency.
          </li>
        </ul>
        <p>
          These are individual orders, and a platform can appeal. They show the route works, not that every claim will
          succeed. Keep your evidence organised.
        </p>

        <h2 className="font-display text-2xl text-foreground mt-8">What changes on 1 January 2027</h2>
        <p>
          The Department of Consumer Affairs notified amendments to the E-Commerce Rules on 9 September 2026, effective 1
          January 2027. For complaints, the changes include: linking with the National Consumer Helpline becomes mandatory
          instead of "best efforts", the grievance officer must give you a copy of your recorded complaint, and marketplaces
          can't bundle fees for unrelated services. The 48-hour and one-month timelines stay. The published summaries do not say
          whether accommodation marketplaces are named, so check the notified text.
        </p>

        <h2 className="font-display text-2xl text-foreground mt-8">Avoiding the problem in the first place</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Pay only through the platform, never by UPI or bank transfer to a host's personal number.</li>
          <li>Check the cancellation policy and refund timelines before you pay.</li>
          <li>Check for a state registration number on the listing; in Goa it must be shown.</li>
          <li>Confirm check-in details with the host a day before you travel.</li>
        </ul>
        <p>
          On Wayzyy, payments are held in escrow until check-in. If a host can't be reached at check-in,
          alert support@wayzyy.com. If they're still unreachable after an hour, you're refunded in full and get a ₹500 credit.
          If the property doesn't match the listing, you must file a claim within two hours of check-in.
          That is our own policy, and you should compare it with other platforms. Our guide to{" "}
          <Link to="/blog/how-to-book-verified-stay-in-goa" className={ext}>
            booking a verified stay in Goa
          </Link>{" "}
          and our explainer on{" "}
          <Link to="/blog/how-dispute-resolution-works-for-hosts" className={ext}>
            how dispute resolution works
          </Link>{" "}
          have the details.
        </p>

        <p className="italic text-muted-foreground border-l-2 border-ember pl-4">
          <span className="block not-italic text-xs uppercase tracking-wide text-ember mb-1">Do this first</span>
          Take screenshots today of any booking you have not yet stayed in. If something goes wrong, dated evidence is the
          difference between a refund and a long argument.
        </p>

        <p className="text-sm text-muted-foreground">
          Sources: LiveLaw report on the Chandigarh District Commission order (14 July 2026); LiveLaw report on the Delhi State
          Commission order; Consumer Protection (E-Commerce) Rules, 2020, as summarised by Khaitan &amp; Co. and others;
          Khaitan &amp; Co. note on the 2026 amendment (18 September 2026); Department of Consumer Affairs material on the National
          Consumer Helpline. This is general information, not legal advice.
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
