import { SEO } from "@/components/SEO";
import { SiteFooter } from "@/components/SiteFooter";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScp09PuPtcxHBjtzLkrdQgRR9KPRLBlNW3mNwEy3X5_w1xrCQ/viewform";

export default function Shoot() {
  return (
    <SEO
      title="Come shoot with Wayzyy: join our next content party"
      description="We travel with a team to a BnB, shoot content, then go out for a cool dinner and exchange more ideas. Fill the form to join the next one."
      path="/shoot"
    >
      <div className="min-h-screen bg-background text-foreground">
        <div className="border-b border-border bg-background/80 backdrop-blur sticky top-0 z-40">
          <div className="container flex items-center gap-4 py-4">
            <Link
              to="/"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Home
            </Link>
            <span className="text-border">·</span>
            <img src="/favicon.svg" alt="Wayzyy" className="h-9 w-9 rounded-full object-cover" />
          </div>
        </div>

        <div className="container max-w-3xl py-6 sm:py-10 space-y-6">
          <h1 className="sr-only">Come shoot with Wayzyy</h1>
          <img
            src="/shoot-header.webp"
            alt="Come shoot with us, by Wayzyy"
            width={1600}
            height={400}
            className="w-full h-auto rounded-2xl"
          />

          <iframe
            src={`${FORM_URL}?embedded=true`}
            title="Come shoot with Wayzyy application form"
            className="block w-full h-[1900px] rounded-2xl border border-border"
          />
          <p className="text-sm text-muted-foreground">
            Form not loading?{" "}
            <a href={FORM_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
              Open it on Google Forms
            </a>
            .
          </p>
        </div>
        <SiteFooter />
      </div>
    </SEO>
  );
}
