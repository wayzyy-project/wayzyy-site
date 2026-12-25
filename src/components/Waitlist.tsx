import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Mail } from "lucide-react";
import { mp } from "@/lib/mixpanel";

type Audience = "host" | "traveler";

export function Waitlist({ defaultAudience = "host" as Audience }) {
  const navigate = useNavigate();
  const [audience, setAudience] = useState<Audience>(defaultAudience);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          audience,
          city: "Other",
        }),
      });

      if (!res.ok) throw new Error("Failed to submit waitlist");

      mp.waitlistSignup(audience, email);
      setSent(true);

      if (audience === "host") {
        toast.success("You're on the host waitlist! Opening your onboarding document...");
        setTimeout(() => {
          navigate("/onboarding?from=waitlist");
        }, 1000);
      } else {
        toast.success("You're in! We'll email you as soon as stays unlock.");
      }
    } catch {
      toast.error("Something went wrong. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-xl space-y-4">
      {/* Audience Toggle */}
      <div className="flex gap-1 rounded-full border border-border/80 bg-card/90 p-1 text-xs sm:text-sm shadow-inner backdrop-blur-md">
        {(["host", "traveler"] as const).map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => setAudience(a)}
            className={
              "relative flex-1 rounded-full px-4 py-2 font-bold transition-all active:scale-[0.97] " +
              (audience === a
                ? "text-background"
                : "text-muted-foreground hover:text-foreground")
            }
          >
            {audience === a && (
              <motion.span
                layoutId="waitlist-pill"
                className="absolute inset-0 rounded-full bg-foreground shadow-sm"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative flex items-center justify-center gap-1.5">
              {a === "host" ? "I'm Hosting (Property Owner)" : "I'm Travelling (Guest)"}
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {!sent ? (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4 rounded-2xl border border-border/60 bg-card/60 p-4 sm:p-6 backdrop-blur-xl shadow-xl"
          >
            {/* Email Input */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5 flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-ember" />
                Email Address <span className="text-ember">*</span>
              </label>
              <Input
                type="email"
                required
                placeholder={
                  audience === "host"
                    ? "host@yourvilla.com"
                    : "traveler@gmail.com"
                }
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 rounded-full bg-background/80 px-5 text-xs sm:text-sm placeholder:text-muted-foreground/60"
              />
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              variant="cta"
              disabled={loading}
              className="w-full h-12 rounded-full text-xs font-bold uppercase tracking-wider gap-2 shadow-lg shadow-ember/20 cursor-pointer"
            >
              {loading ? (
                "Submitting…"
              ) : audience === "host" ? (
                <>Join the host waitlist <ArrowRight className="h-4 w-4" /></>
              ) : (
                <>Get early access. Free for travelers <ArrowRight className="h-4 w-4" /></>
              )}
            </Button>
          </motion.form>
        ) : (
          <motion.div
            key="ok"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-ember/40 bg-ember/10 p-6 sm:p-8 text-center space-y-3 shadow-xl backdrop-blur-md"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-ember text-white shadow-lg shadow-ember/30">
              <Check className="h-6 w-6" />
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-foreground">
              You're on the {audience === "host" ? "Founding Hosts" : "Early Travelers"} List!
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
              {audience === "host"
                ? "Our team is onboarding homestays and villas in waves. We will reach out on WhatsApp and email before doors open."
                : "We've locked in your early access. You'll receive private booking links the moment verified stays go live."}
            </p>
            <div className="pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSent(false);
                  setEmail("");
                }}
                className="rounded-full text-xs font-semibold px-5"
              >
                Add another property or email
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="text-[11px] text-muted-foreground text-center sm:text-left leading-relaxed">
        {audience === "host"
          ? "0% per-booking commission. 100% direct guest connection with Aadhaar digital verification."
          : "No hidden booking markups. Transparent, verified homestays across Goa, Bangalore, Jaipur & beyond."}
      </p>
    </div>
  );
}
