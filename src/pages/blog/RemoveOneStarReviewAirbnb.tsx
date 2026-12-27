import { BlogLayout } from "@/components/BlogLayout";
import { blogPosts } from "@/lib/blogPosts";
import { HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";

const post = blogPosts.find((p) => p.slug === "remove-1-star-review-airbnb")!;

const ext = "text-ember hover:underline";

const faqs = [
  {
    q: "Can I remove a 1-star review on Airbnb?",
    a: "Not on your own, and not because you disagree with it. Airbnb removes a review only if it breaks the Reviews Policy, for example if it is irrelevant, fake, tied to an extortion threat, or contains harmful content. You can ask Airbnb to review it by submitting a removal request.",
  },
  {
    q: "How long does Airbnb take to decide on a review removal request?",
    a: "Airbnb says it usually emails its decision within 48 hours. You can ask for removal of a review you received at any time, and you can submit a request for the same review up to two times.",
  },
  {
    q: "Does a removed review still count towards my rating?",
    a: "No. Removed reviews are excluded from both the listing rating and the host rating, which are averages of the overall scores from reviews.",
  },
  {
    q: "Can a guest take their review down?",
    a: "Yes. A guest can remove a review they wrote up to 30 days after it was published. After that, the review stays unless it violates the policy.",
  },
  {
    q: "Can a cancelled booking get a review?",
    a: "If a reservation is cancelled before check-in, neither side can review it. Reservations cancelled on or after the check-in day may be reviewable. If a guest never arrived or cancelled for reasons unrelated to the listing and still reviewed it, that review may be removed.",
  },
  {
    q: "Should I offer a refund if the guest agrees to remove the review?",
    a: "No. Airbnb's policy prohibits trading reviews for a discount, refund or reciprocal review, and that applies to hosts as well as guests. Offering money to change a review can put your own listing or account at risk.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const steps = [
  { name: "Read the review against the policy", text: "Ask whether it is irrelevant, fake, tied to a threat or demand, from a competitor, retaliatory or harmful. If it is only harsh or unfair, removal is unlikely." },
  { name: "Gather evidence from the platform", text: "Screenshot the booking record, the message thread and any threat or demand. Keep all communication inside the Airbnb inbox so Airbnb can see it." },
  { name: "Submit a removal request", text: "In your Airbnb account, choose Get started on the review dispute page, select the review, pick the removal reason, explain why and upload your documents." },
  { name: "Leave out sensitive personal data", text: "Don't include government IDs, health details, information about children or criminal history. Airbnb says it won't consider it." },
  { name: "Wait for the decision, then reply publicly if needed", text: "Airbnb usually decides within 48 hours. If it stays, post one short, calm public response written for future guests." },
];

const howToJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to request removal of a 1-star review on Airbnb",
  step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })),
};

const willRemove = [
  { type: "Irrelevant", detail: "The guest never arrived or cancelled for reasons unrelated to your listing, reviewed a different service, or has no first-hand experience of the stay.", evidence: "Booking record, cancellation details" },
  { type: "Fake", detail: "Not based on a real reservation. Reviews must come from someone who took part in the booking.", evidence: "Reservation record" },
  { type: "Extortion or pressure", detail: "The guest threatened a bad review to get a refund, compensation or a reciprocal review.", evidence: "The exact messages, saved from the Airbnb thread" },
  { type: "Competitor or affiliated reviewer", detail: "Written by someone directly competing with or affiliated with the listing.", evidence: "Proof of the connection" },
  { type: "Retaliatory", detail: "Narrowly defined: the reviewer broke a policy, was told, and then left a biased review because it was reported.", evidence: "The violation notice and its timing" },
  { type: "Content policy breach", detail: "Explicit, discriminatory, harmful, fraudulent or illegal content.", evidence: "The review text itself" },
];

const wontRemove = [
  "You disagree with the star rating, for example 'Nice home and great stay' with 3 stars.",
  "It mentions things outside your control, like a noisy neighbourhood. Airbnb says that can still help future guests.",
  "It is a subjective opinion, like 'the kitchen was small and cramped'.",
  "It is unfair, exaggerated or hurts your ranking. Airbnb says it generally doesn't mediate disputes about whether a review is accurate.",
];

const maths = [
  { reviews: "20 reviews averaging 4.90", after: "4.71" },
  { reviews: "50 reviews averaging 4.90", after: "4.82" },
  { reviews: "100 reviews averaging 4.90", after: "4.86" },
];

export default function RemoveOneStarReviewAirbnb() {
  return (
    <BlogLayout
      title={post.title}
      description={post.description}
      metaTitle={post.metaTitle}
      metaDescription={post.metaDescription}
      heroImage={post.heroImage}
      heroImageAlt="Illustration of a review card with one gold star and four grey stars, a flag icon beside it and a reply bubble below"
      publishedDate={post.publishedDate}
      slug={post.slug}
      extraJsonLd={[faqJsonLd, howToJsonLd]}
    >
      <div className="space-y-6">
        <div className="rounded-2xl border border-ember/30 bg-ember/5 p-6">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Quick answer:</strong> you can't remove a 1-star review on Airbnb because you
            dislike it. Airbnb removes a review only if it breaks its Reviews Policy: it is irrelevant, fake, tied to an
            extortion threat, written by a competitor, genuinely retaliatory or harmful. You ask by submitting a removal request
            with evidence, and Airbnb usually replies within 48 hours. If the review stays, a calm public response and fixing
            the cause do more for your listing than arguing.
          </p>
        </div>

        <h2 className="font-display text-2xl text-foreground mt-8">When Airbnb will remove a review</h2>
        <p>
          Airbnb says reviews must be relevant, authentic and trustworthy, and that its policy is informed by consumer laws on
          online reviews, so reviews can only be removed in limited circumstances. These are the situations that qualify.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead className="bg-card">
              <tr>
                <th className="text-left p-3 border-b border-border">Reason</th>
                <th className="text-left p-3 border-b border-border">What it means</th>
                <th className="text-left p-3 border-b border-border">Evidence to attach</th>
              </tr>
            </thead>
            <tbody>
              {willRemove.map((r) => (
                <tr key={r.type}>
                  <td className="p-3 border-b border-border font-medium whitespace-nowrap">{r.type}</td>
                  <td className="p-3 border-b border-border text-muted-foreground">{r.detail}</td>
                  <td className="p-3 border-b border-border text-muted-foreground">{r.evidence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="font-display text-2xl text-foreground mt-8">When it won't</h2>
        <p>Reviews that don't violate the policy stay published. These common reasons don't qualify:</p>
        <ul className="list-disc pl-6 space-y-2">
          {wontRemove.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>

        <h2 className="font-display text-2xl text-foreground mt-8">How to request removal, step by step</h2>
        <ol className="list-decimal pl-6 space-y-3">
          {steps.map((s) => (
            <li key={s.name}>
              <strong>{s.name}.</strong> {s.text}
            </li>
          ))}
        </ol>
        <p>
          Who can submit: the listing owner, a full-access co-host, or a hosting team member with the right permissions.
          You can ask at any time, and up to two times for the same review. If a request is already pending, you may have to wait
          for the decision. If Airbnb removes the review, it emails the reviewer with the reason, and the reviewer can contact
          Airbnb if they think it was a mistake. New information from them can change the outcome.
        </p>

        <p className="italic text-muted-foreground border-l-2 border-ember pl-4">
          <span className="block not-italic text-xs uppercase tracking-wide text-ember mb-1">Make your two attempts count</span>
          Because you only get two requests per review, put your best evidence in the first one. Pick the single clearest
          reason instead of listing every complaint, and quote the exact words from the message or review that break the rule.
        </p>

        <h2 className="font-display text-2xl text-foreground mt-8">If the review stays: reply for the next guest</h2>
        <p>
          Airbnb lets you post a public response to any review as long as your reply follows the Reviews Policy. Write it for
          the next guest, not the one who left it.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Wait a day before you write, and keep it to three or four sentences.</li>
          <li>Thank them, state the facts briefly, and say what you changed, such as a new AC unit or a cleaning checklist.</li>
          <li>Don't argue, blame the guest, or share their personal details.</li>
          <li>If the review is untrue, correct the one fact that matters and stop there.</li>
        </ul>

        <h2 className="font-display text-2xl text-foreground mt-8">How much does one 1-star review really cost you?</h2>
        <p>
          A listing's rating is the average of the overall scores from all its reviews, and it shows in search only after three
          reviews. That means every extra review dilutes a bad one. Here is what a single 1-star review does to a 4.90 average.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
            <thead className="bg-card">
              <tr>
                <th className="text-left p-3 border-b border-border">Before</th>
                <th className="text-left p-3 border-b border-border">After one 1-star review</th>
              </tr>
            </thead>
            <tbody>
              {maths.map((m) => (
                <tr key={m.reviews}>
                  <td className="p-3 border-b border-border">{m.reviews}</td>
                  <td className="p-3 border-b border-border text-muted-foreground">{m.after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-muted-foreground">
          Worked out as (reviews × 4.90 + 1) ÷ (reviews + 1), rounded to two places. These are our own calculations to show the
          effect, not Airbnb figures. Airbnb's sub-category ratings stay private to you and Airbnb.
        </p>

        <h2 className="font-display text-2xl text-foreground mt-8">What not to do</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Don't offer money for a better review.</strong> Airbnb prohibits trading reviews for a discount, refund,
            reciprocal review or promise not to take negative action. It can restrict, suspend or remove the listing or
            account.
          </li>
          <li>
            <strong>Don't pressure the guest to change it.</strong> Coordinating, incentivising or pressuring others to
            influence reviews is itself a violation.
          </li>
          <li>
            <strong>Don't ask friends to write 5-star reviews.</strong> Reviews must come from people who took part in the
            reservation.
          </li>
          <li>
            <strong>Don't threaten the guest or publish their details.</strong> If a guest threatens you, report it with
            evidence and take legal advice if it continues.
          </li>
        </ul>

        <h2 className="font-display text-2xl text-foreground mt-8">Preventing the next one</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Match photos and descriptions to reality, especially for the things guests complain about most.</li>
          <li>Message the guest on arrival day and again mid-stay, so problems reach you before they reach a review.</li>
          <li>Keep every conversation inside the platform's messaging so you have a record.</li>
          <li>Don't give in to refund demands made under a review threat; report them instead.</li>
        </ul>
        <p>
          For how guest threats and disputes are handled end to end, see{" "}
          <Link to="/blog/how-dispute-resolution-works-for-hosts" className={ext}>
            how dispute resolution works for hosts
          </Link>
          . If you are weighing platforms, our{" "}
          <Link to="/blog/best-airbnb-alternatives-india" className={ext}>
            Airbnb alternatives guide
          </Link>{" "}
          compares them. Guests with their own complaint can read{" "}
          <Link to="/blog/host-cancelled-booking-refund-rights-india" className={ext}>
            their refund rights
          </Link>
          .
        </p>

        <h2 className="font-display text-2xl text-foreground mt-8">How reviews work on Wayzyy</h2>
        <p>
          Wayzyy uses a double-blind review window of 14 days after checkout, as Airbnb does, and its Review &amp; Rating
          Policy names a guest threatening a bad review to extract an unapproved refund as prohibited extortion; content tied
          to it is deleted. Wayzyy moderates reviews but doesn't alter their content. This is our own policy, so judge it
          against the others, and see the{" "}
          <Link to="/blog/airbnb-hosting-india-2027-checklist" className={ext}>
            2027 hosting checklist
          </Link>{" "}
          for the wider picture.
        </p>

        <p className="text-sm text-muted-foreground">
          Sources: Airbnb Help Centre articles on the Reviews Policy, removing a review and how reviews work (airbnb.com/help,
          reviewed December 2026). Airbnb says the policy may be applied differently where local law requires. This is general
          information, not legal advice.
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
