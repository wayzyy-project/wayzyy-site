import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { Routes, Route } from "react-router-dom";

import Index from "@/pages/Index";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import PaymentRefundPolicy from "@/pages/PaymentRefundPolicy";
import HostTerms from "@/pages/HostTerms";
import GuestTerms from "@/pages/GuestTerms";
import Policies from "@/pages/Policies";
import PolicyDocPage from "@/pages/PolicyDocPage";
import EarningsCalculator from "@/pages/EarningsCalculator";
import About from "@/pages/About";
import Careers from "@/pages/Careers";
import Shoot from "@/pages/Shoot";
import GoaHostComplianceChecklist from "@/pages/GoaHostComplianceChecklist";
import { AREA_GUIDES, TRIP_GUIDES } from "@/data/areaGuides";

import BlogIndex from "@/pages/blog/BlogIndex";
import BestAirbnbAlternativesGoa from "@/pages/blog/BestAirbnbAlternativesGoa";
import WhyGoaVillasCostDifferent from "@/pages/blog/WhyGoaVillasCostDifferent";
import NorthGoaVsSouthGoa from "@/pages/blog/NorthGoaVsSouthGoa";
import WorkationGoaGuide from "@/pages/blog/WorkationGoaGuide";
import GoaScooterRentalGuide from "@/pages/blog/GoaScooterRentalGuide";
import BestTimeToVisitGoa from "@/pages/blog/BestTimeToVisitGoa";
import GoaTripBudgetGuide from "@/pages/blog/GoaTripBudgetGuide";
import AssagaoVillasGuide from "@/pages/blog/AssagaoVillasGuide";
import SiolimVillasGuide from "@/pages/blog/SiolimVillasGuide";
import MandremBeachGuide from "@/pages/blog/MandremBeachGuide";
import MorjimBeachGuide from "@/pages/blog/MorjimBeachGuide";
import AshwemBeachGuide from "@/pages/blog/AshwemBeachGuide";
import VagatorBeachGuide from "@/pages/blog/VagatorBeachGuide";
import AnjunaBeachGuide from "@/pages/blog/AnjunaBeachGuide";
import NorthGoaVillasVsSouthGoaVillas from "@/pages/blog/NorthGoaVillasVsSouthGoaVillas";
import NorthGoaTravelGuide from "@/pages/blog/NorthGoaTravelGuide";
import WhereToStayInGoa from "@/pages/blog/WhereToStayInGoa";
import GoaWorkCafesGuide from "@/pages/blog/GoaWorkCafesGuide";
import GoaNightlifeGuide from "@/pages/blog/GoaNightlifeGuide";
import GoaBeachesGuide from "@/pages/blog/GoaBeachesGuide";
import GoaFoodGuide from "@/pages/blog/GoaFoodGuide";
import GoaMarketsGuide from "@/pages/blog/GoaMarketsGuide";
import GoaItineraryGuide from "@/pages/blog/GoaItineraryGuide";
import GoaMonsoonGuide from "@/pages/blog/GoaMonsoonGuide";
import GoaTransportGuide from "@/pages/blog/GoaTransportGuide";
import GoaHotelVsVillaVsHomestay from "@/pages/blog/GoaHotelVsVillaVsHomestay";
import GoaFamilyTripGuide from "@/pages/blog/GoaFamilyTripGuide";
import WhyWeDecidedToBuildWayzyyDifferently from "@/pages/blog/WhyWeDecidedToBuildWayzyyDifferently";
import AirbnbVsBookingVsWayzyy from "@/pages/blog/AirbnbVsBookingVsWayzyy";
import HowMuchCanYouEarnVacationRentalGoa from "@/pages/blog/HowMuchCanYouEarnVacationRentalGoa";
import HiddenCostsOfRunningAnAirbnb from "@/pages/blog/HiddenCostsOfRunningAnAirbnb";
import HowToStartAirbnbBusinessIndia from "@/pages/blog/HowToStartAirbnbBusinessIndia";
import WhyRentalBusinessesNeverScaleBeyondOneProperty from "@/pages/blog/WhyRentalBusinessesNeverScaleBeyondOneProperty";
import SouthGoaTravelGuide from "@/pages/blog/SouthGoaTravelGuide";
import GalgibagaBeachGuide from "@/pages/blog/GalgibagaBeachGuide";
import PalolemBeachGuide from "@/pages/blog/PalolemBeachGuide";
import WhereToStayInSouthGoa from "@/pages/blog/WhereToStayInSouthGoa";
import RealCostOfAirbnbFee from "@/pages/blog/RealCostOfAirbnbFee";
import GoaAirbnbEarningsFalling from "@/pages/blog/GoaAirbnbEarningsFalling";
import AgondaBeachGuide from "@/pages/blog/AgondaBeachGuide";
import PatnemBeachGuide from "@/pages/blog/PatnemBeachGuide";
import ColaBeachGuide from "@/pages/blog/ColaBeachGuide";
import ButterflyBeachGuide from "@/pages/blog/ButterflyBeachGuide";
import DudhsagarFallsGuide from "@/pages/blog/DudhsagarFallsGuide";
import CaboDeRamaFortGuide from "@/pages/blog/CaboDeRamaFortGuide";
import CotigaoWildlifeSanctuaryGuide from "@/pages/blog/CotigaoWildlifeSanctuaryGuide";
import SilentNoiseGoaGuide from "@/pages/blog/SilentNoiseGoaGuide";
import KakolemBeachGuide from "@/pages/blog/KakolemBeachGuide";
import AirbnbAlternativeLanding from "@/pages/AirbnbAlternativeLanding";
import AppLaunchSoon from "@/pages/AppLaunchSoon";
import WaitlistChooser from "@/pages/WaitlistChooser";
import WaitlistTravelers from "@/pages/WaitlistTravelers";
import AguadaMonsoonHeritageGuide from "@/pages/blog/AguadaMonsoonHeritageGuide";
import GoaAirbnbRegistrationRules from "@/pages/blog/GoaAirbnbRegistrationRules";
import CandolimBeachGuide from "@/pages/blog/CandolimBeachGuide";
import CalanguteBeachGuide from "@/pages/blog/CalanguteBeachGuide";
import BagaBeachGuide from "@/pages/blog/BagaBeachGuide";
import GoaTimeAppAirbnbHosts from "@/pages/blog/GoaTimeAppAirbnbHosts";
import FormCForeignGuestsGoa from "@/pages/blog/FormCForeignGuestsGoa";
import IsAirbnbLegalInGoa from "@/pages/blog/IsAirbnbLegalInGoa";
import GstForAirbnbHostsIndia from "@/pages/blog/GstForAirbnbHostsIndia";
import UnmarriedCouplesGoaStays from "@/pages/blog/UnmarriedCouplesGoaStays";
import HotelsInGoa from "@/pages/blog/HotelsInGoa";
import WayzyyVsAirbnbGoaPriceTest from "@/pages/blog/WayzyyVsAirbnbGoaPriceTest";
import IsAirbnbLegalInIndia from "@/pages/blog/IsAirbnbLegalInIndia";
import HomestayRegistrationRulesByStateIndia from "@/pages/blog/HomestayRegistrationRulesByStateIndia";
import AirbnbInHousingSocietyIndia from "@/pages/blog/AirbnbInHousingSocietyIndia";
import GoaDecemberNewYearGuide from "@/pages/blog/GoaDecemberNewYearGuide";
import BestAirbnbAlternativesIndia from "@/pages/blog/BestAirbnbAlternativesIndia";
import LongWeekends2027India from "@/pages/blog/LongWeekends2027India";
import AirbnbHostingIndia2027Checklist from "@/pages/blog/AirbnbHostingIndia2027Checklist";
import IndiaShortTermRentalTrends2027 from "@/pages/blog/IndiaShortTermRentalTrends2027";
import IsAirbnbLegalInDelhi from "@/pages/blog/IsAirbnbLegalInDelhi";
import HostCancelledBookingRefundRightsIndia from "@/pages/blog/HostCancelledBookingRefundRightsIndia";
import IncomeTaxAirbnbHostsIndia from "@/pages/blog/IncomeTaxAirbnbHostsIndia";
import FireSafetyHomestayHostsIndia from "@/pages/blog/FireSafetyHomestayHostsIndia";
import RemoveOneStarReviewAirbnb from "@/pages/blog/RemoveOneStarReviewAirbnb";
import HowMuchDoAirbnbHostsEarnIndia from "@/pages/blog/HowMuchDoAirbnbHostsEarnIndia";
import IdProofForHotelCheckInIndia from "@/pages/blog/IdProofForHotelCheckInIndia";
import AirbnbPricingUpdate15PercentFee from "@/pages/blog/AirbnbPricingUpdate15PercentFee";
import GoaPrivatePoolVillasForEight from "@/pages/blog/GoaPrivatePoolVillasForEight";
import GoaVillaBookingFeesExplained from "@/pages/blog/GoaVillaBookingFeesExplained";
import ListGoaVillaWithoutCommission from "@/pages/blog/ListGoaVillaWithoutCommission";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Hashed files from the Vite build that just ran (dist/assets).
const builtAssets: string[] = (() => {
  try { return fs.readdirSync(path.join(__dirname, "..", "dist", "assets")); } catch { return []; }
})();

// The live homepage fetches its listings in the browser. Give crawlers and
// visitors an initial page with the same browse and guide links while it loads.
export function HomeSeoFallback() {
  return <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <h1 className="font-display text-3xl font-bold">Find villas and stays in Goa</h1>
    <p className="mt-3 max-w-3xl">Browse Wayzyy stays by area or travel style. Open a listing to check its amenities, house rules, dates and total price before booking.</p>
    <nav aria-label="Browse Goa stays" className="mt-8">
      <h2 className="text-xl font-bold">Browse stays</h2>
      <ul className="mt-3 flex flex-wrap gap-4">
        <li><a href="/goa/stays">All Goa stays</a></li>
        <li><a href="/goa/stays/villas">Villas and homes</a></li>
        <li><a href="/goa/stays/pools">Stays with a pool</a></li>
        <li><a href="/goa/stays/pet-friendly">Pet-friendly stays</a></li>
        <li><a href="/goa/stays/for-groups">Stays for groups</a></li>
      </ul>
    </nav>
    <section className="mt-8" aria-labelledby="areas-heading">
      <h2 id="areas-heading" className="text-xl font-bold">Explore Goa by area</h2>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {AREA_GUIDES.map(({ area, blurb, guide }) => <li key={guide}><a href={guide}>{area}</a> — {blurb}</li>)}
      </ul>
    </section>
    <nav aria-label="Plan your Goa trip" className="mt-8">
      <h2 className="text-xl font-bold">Plan your Goa trip</h2>
      <ul className="mt-3 flex flex-wrap gap-4">
        {TRIP_GUIDES.map(({ title, to }) => <li key={to}><a href={to}>{title}</a></li>)}
      </ul>
    </nav>
  </main>;
}

// route -> component, mirrors src/App.tsx
const routes: Record<string, React.ComponentType> = {
  "/": HomeSeoFallback,
  "/privacy": PrivacyPolicy,
  "/payment-refund": PaymentRefundPolicy,
  "/host-terms": HostTerms,
  "/guest-terms": GuestTerms,
  "/policies": Policies,
  "/policies/cancellation": PolicyDocPage,
  "/policies/community-guidelines": PolicyDocPage,
  "/policies/damage-security": PolicyDocPage,
  "/policies/discrimination-inclusion": PolicyDocPage,
  "/policies/grievance-redressal": PolicyDocPage,
  "/policies/dispute-resolution": PolicyDocPage,
  "/policies/prohibited-content": PolicyDocPage,
  "/policies/review-rating": PolicyDocPage,
  "/policies/trust-safety": PolicyDocPage,
  "/earnings-calculator": EarningsCalculator,
  "/about": Index,
  "/about/team": About,
  "/careers": Careers,
  "/shoot": Shoot,
  "/goa-host-compliance-checklist": GoaHostComplianceChecklist,

  "/blog": BlogIndex,
  "/blog/goa-private-pool-villas-for-8-people": GoaPrivatePoolVillasForEight,
  "/blog/goa-villa-booking-fees-explained": GoaVillaBookingFeesExplained,
  "/blog/list-goa-villa-without-commission": ListGoaVillaWithoutCommission,
  "/blog/airbnb-pricing-update-15-percent-fee-lowest-price": AirbnbPricingUpdate15PercentFee,
  "/blog/best-airbnb-alternatives-goa": BestAirbnbAlternativesGoa,
  "/blog/why-villas-goa-different-prices-platforms": WhyGoaVillasCostDifferent,
  "/blog/north-goa-vs-south-goa-guide": NorthGoaVsSouthGoa,
  "/blog/workation-goa-guide": WorkationGoaGuide,
  "/blog/goa-scooter-rental-guide": GoaScooterRentalGuide,
  "/blog/best-time-to-visit-goa": BestTimeToVisitGoa,
  "/blog/goa-trip-budget-guide": GoaTripBudgetGuide,
  "/blog/assagao-goa-villas-guide": AssagaoVillasGuide,
  "/blog/siolim-goa-villas-guide": SiolimVillasGuide,
  "/blog/mandrem-goa-beach-guide": MandremBeachGuide,
  "/blog/morjim-goa-beach-guide": MorjimBeachGuide,
  "/blog/ashwem-goa-beach-guide": AshwemBeachGuide,
  "/blog/vagator-goa-beach-guide": VagatorBeachGuide,
  "/blog/anjuna-goa-beach-guide": AnjunaBeachGuide,
  "/blog/north-goa-villas-vs-south-goa-villas": NorthGoaVillasVsSouthGoaVillas,
  "/blog/north-goa-travel-guide": NorthGoaTravelGuide,
  "/blog/where-to-stay-in-goa": WhereToStayInGoa,
  "/blog/goa-work-cafes-guide": GoaWorkCafesGuide,
  "/blog/goa-nightlife-guide": GoaNightlifeGuide,
  "/blog/goa-beaches-guide": GoaBeachesGuide,
  "/blog/goa-food-guide": GoaFoodGuide,
  "/blog/goa-markets-guide": GoaMarketsGuide,
  "/blog/goa-itinerary-guide": GoaItineraryGuide,
  "/blog/goa-monsoon-guide": GoaMonsoonGuide,
  "/blog/goa-transport-guide": GoaTransportGuide,
  "/blog/goa-hotel-vs-villa-vs-homestay": GoaHotelVsVillaVsHomestay,
  "/blog/goa-family-trip-guide": GoaFamilyTripGuide,
  "/blog/why-we-decided-to-build-wayzyy-differently": WhyWeDecidedToBuildWayzyyDifferently,
  "/blog/airbnb-vs-booking-vs-wayzyy": AirbnbVsBookingVsWayzyy,
  "/blog/how-much-can-you-earn-vacation-rental-goa": HowMuchCanYouEarnVacationRentalGoa,
  "/blog/hidden-costs-of-running-an-airbnb": HiddenCostsOfRunningAnAirbnb,
  "/blog/how-to-start-airbnb-business-india": HowToStartAirbnbBusinessIndia,
  "/blog/why-rental-businesses-never-scale-beyond-one-property": WhyRentalBusinessesNeverScaleBeyondOneProperty,
  "/blog/south-goa-travel-guide": SouthGoaTravelGuide,
  "/blog/galgibaga-beach-goa-guide": GalgibagaBeachGuide,
  "/blog/palolem-beach-south-goa-guide": PalolemBeachGuide,
  "/blog/where-to-stay-in-south-goa": WhereToStayInSouthGoa,
  "/blog/real-cost-of-airbnb-fee": RealCostOfAirbnbFee,
  "/blog/why-goa-airbnb-earnings-are-falling": GoaAirbnbEarningsFalling,
  "/blog/agonda-beach-south-goa-guide": AgondaBeachGuide,
  "/blog/patnem-beach-south-goa-guide": PatnemBeachGuide,
  "/blog/cola-beach-goa-guide": ColaBeachGuide,
  "/blog/butterfly-beach-goa-guide": ButterflyBeachGuide,
  "/blog/dudhsagar-falls-goa-guide": DudhsagarFallsGuide,
  "/blog/cabo-de-rama-fort-goa-guide": CaboDeRamaFortGuide,
  "/blog/cotigao-wildlife-sanctuary-goa-guide": CotigaoWildlifeSanctuaryGuide,
  "/blog/silent-noise-goa-guide": SilentNoiseGoaGuide,
  "/blog/kakolem-beach-goa-guide": KakolemBeachGuide,
  "/airbnb-alternative": AirbnbAlternativeLanding,
  "/explore": AppLaunchSoon,
  "/waitlist": WaitlistChooser,
  "/waitlist/travelers": WaitlistTravelers,
  "/blog/aguada-port-jail-monsoon-heritage-tourism-guide": AguadaMonsoonHeritageGuide,
  "/blog/goa-airbnb-registration-rules": GoaAirbnbRegistrationRules,
  "/blog/candolim-goa-beach-guide": CandolimBeachGuide,
  "/blog/calangute-goa-beach-guide": CalanguteBeachGuide,
  "/blog/baga-goa-beach-guide": BagaBeachGuide,
  "/blog/goa-time-app-airbnb-hosts": GoaTimeAppAirbnbHosts,
  "/blog/form-c-foreign-guests-airbnb-hosts-goa": FormCForeignGuestsGoa,
  "/blog/is-airbnb-legal-in-goa": IsAirbnbLegalInGoa,
  "/blog/gst-for-airbnb-hosts-india": GstForAirbnbHostsIndia,
  "/blog/unmarried-couples-goa-hotels-villas": UnmarriedCouplesGoaStays,
  "/blog/hotels-in-goa": HotelsInGoa,
  "/blog/wayzyy-vs-airbnb-goa-price-test": WayzyyVsAirbnbGoaPriceTest,
  "/blog/is-airbnb-legal-in-india": IsAirbnbLegalInIndia,
  "/blog/homestay-registration-rules-by-state-india": HomestayRegistrationRulesByStateIndia,
  "/blog/airbnb-in-housing-society-india": AirbnbInHousingSocietyIndia,
  "/blog/goa-december-new-year-guide-2026": GoaDecemberNewYearGuide,
  "/blog/best-airbnb-alternatives-india": BestAirbnbAlternativesIndia,
  "/blog/long-weekends-2027-india": LongWeekends2027India,
  "/blog/airbnb-hosting-india-2027-checklist": AirbnbHostingIndia2027Checklist,
  "/blog/india-short-term-rental-trends-2027": IndiaShortTermRentalTrends2027,
  "/blog/is-airbnb-legal-in-delhi": IsAirbnbLegalInDelhi,
  "/blog/host-cancelled-booking-refund-rights-india": HostCancelledBookingRefundRightsIndia,
  "/blog/income-tax-airbnb-hosts-india": IncomeTaxAirbnbHostsIndia,
  "/blog/fire-safety-homestay-airbnb-hosts-india": FireSafetyHomestayHostsIndia,
  "/blog/remove-1-star-review-airbnb": RemoveOneStarReviewAirbnb,
  "/blog/how-much-do-airbnb-hosts-earn-india": HowMuchDoAirbnbHostsEarnIndia,
  "/blog/id-proof-for-hotel-check-in-india": IdProofForHotelCheckInIndia,
};

const output: Record<string, string> = {};
let failures = 0;

for (const [route, Component] of Object.entries(routes)) {
  try {
    let element = React.createElement(Component);
    if (route.startsWith("/policies/")) {
      element = React.createElement(
        Routes,
        null,
        React.createElement(Route, { path: "/policies/:docId", element: React.createElement(Component) })
      );
    }
    const html = renderToStaticMarkup(
      React.createElement(StaticRouter, { location: route }, element)
    );
    // Imported images resolve to file:///…/src/assets/x.webp under tsx;
    // point them at the hashed copies the Vite build just wrote, or the
    // prerendered page shows broken images until React takes over.
    output[route] = html.replace(/file:\/\/[^"' )]*\/src\/assets\/(?:[^"' )]*\/)?([^/"' )]+)\.(webp|png|jpe?g|svg|avif)/g, (m, base, ext) => {
      const hit = builtAssets.find((f) => f.startsWith(`${base}-`) && f.endsWith(`.${ext}`));
      return hit ? `/assets/${hit}` : "";
    });
    console.log(`SSR ok: ${route} (${html.length} chars)`);
  } catch (err) {
    failures++;
    console.error(`SSR FAILED: ${route}`, err instanceof Error ? err.message : err);
  }
}

const outPath = path.join(__dirname, ".ssr-output.json");
fs.writeFileSync(outPath, JSON.stringify(output), "utf8");
console.log(`\nWrote ${Object.keys(output).length} rendered routes to ${outPath}`);

if (failures > 0) {
  console.error(`${failures} route(s) failed to SSR — falling back to client-only render for those.`);
}
