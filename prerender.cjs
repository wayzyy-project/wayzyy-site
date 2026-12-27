const fs = require('fs');
const path = require('path');

// 0. Load server-rendered article HTML (produced by scripts/ssr-blog.tsx), if present.
// This is what makes the prerendered pages actually crawlable by bots that don't run JS
// (GPTBot, ClaudeBot, PerplexityBot, CCBot) — without it they'd only ever see meta tags.
const ssrOutputPath = path.join(__dirname, 'scripts', '.ssr-output.json');
let ssrOutput = {};
if (fs.existsSync(ssrOutputPath)) {
  ssrOutput = JSON.parse(fs.readFileSync(ssrOutputPath, 'utf8'));
  console.log(`Loaded SSR content for ${Object.keys(ssrOutput).length} route(s).`);
} else {
  console.warn('No scripts/.ssr-output.json found — run `npm run ssr:blog` first. Falling back to meta-only prerendering.');
}

// 1. Load blog posts metadata
let blogPostsCode = fs.readFileSync('./src/lib/blogPosts.ts', 'utf8');
// remove interface definition
blogPostsCode = blogPostsCode.replace(/export interface BlogPostMeta[\s\S]*?\n\}/g, '');
// remove type annotation
blogPostsCode = blogPostsCode.replace(': BlogPostMeta[]', '');
// replace export const with const
blogPostsCode = blogPostsCode.replace('export const blogPosts', 'const blogPosts');
// append module exports
blogPostsCode += '\nmodule.exports = { blogPosts };';

// evaluate the code to get the array
const evalModule = { exports: {} };
const runCode = new Function('module', 'exports', 'require', blogPostsCode);
runCode(evalModule, evalModule.exports, require);
const blogPosts = evalModule.exports.blogPosts;

// 2. Read compiled index.html
const indexHtmlPath = path.join(__dirname, 'dist', 'index.html');
if (!fs.existsSync(indexHtmlPath)) {
  console.error('Error: Build files not found in dist/. Run npm run build first.');
  process.exit(1);
}
const templateHtml = fs.readFileSync(indexHtmlPath, 'utf8');

// 3. Define routes and their specific metadata
const routes = [
  {
    path: '/news/sarvam-startup-program',
    title: 'Wayzyy selected for the Sarvam AI Startup Program',
    description: "Wayzyy has been selected for the Sarvam AI Startup Program to build next-generation multilingual AI hospitality tools on India's sovereign AI infrastructure.",
    ogType: 'article',
    ogImage: '/og-sarvam.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      "headline": "Wayzyy selected for the Sarvam AI Startup Program",
      "url": "https://wayzyy.com/news/sarvam-startup-program",
      "description": "Wayzyy has been selected for the Sarvam AI Startup Program to build next-generation multilingual AI hospitality tools on India's sovereign AI infrastructure.",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/gig-challenge',
    title: 'Wayzyy $1,000 Solo Developer Challenge',
    description: "Build a real chat-moderation feature for Wayzyy and get considered for a $1,000/month build-with-us role. Open to solo developers, submissions reviewed on a rolling basis.",
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Wayzyy $1,000 Solo Developer Challenge",
      "url": "https://wayzyy.com/gig-challenge",
      "description": "Build a real chat-moderation feature for Wayzyy and get considered for a $1,000/month build-with-us role.",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/build-with-us',
    title: 'Wayzyy $1,000 Solo Developer Challenge',
    description: "Build a real chat-moderation feature for Wayzyy and get considered for a $1,000/month build-with-us role. Open to solo developers, submissions reviewed on a rolling basis.",
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Wayzyy $1,000 Solo Developer Challenge",
      "url": "https://wayzyy.com/build-with-us",
      "description": "Build a real chat-moderation feature for Wayzyy and get considered for a $1,000/month build-with-us role.",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/onboarding',
    title: 'Founding Hosts Onboarding Deck (Goa 2026) | Wayzyy',
    description: 'Official Wayzyy Founding Hosts Onboarding Presentation for Goa villa and homestay owners. Explore 0% host commission, real market data, credit packs, and direct host protection.',
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Founding Hosts Onboarding Deck (Goa 2026) | Wayzyy",
      "url": "https://wayzyy.com/onboarding",
      "description": "Official Wayzyy Founding Hosts Onboarding Presentation for Goa villa and homestay owners.",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/host-onboarding',
    title: 'Welcome, Goa hosts — bring your properties to Wayzyy',
    description: 'Submit your properties in one simple form. Our team verifies them, and they go live on Wayzyy the moment we launch.',
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Wayzyy Host Onboarding",
      "url": "https://wayzyy.com/host-onboarding",
      "description": "Submit your properties in one simple form. Our team verifies them, and they go live on Wayzyy the moment we launch.",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/grand-prix',
    title: 'Wayzyy Grand Prix Hackathon — Pitch, Win, Get Hired',
    description: "Grand Prix Hackathon participants: pitch how you'd make Wayzyy better than Airbnb. ₹500 in Wayzyy credits for every offline team, and a $1,000/month build-with-us opportunity for the strongest pitch.",
    ogType: 'website',
    ogImage: '/og-grand-prix.jpg',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Wayzyy Grand Prix Hackathon",
      "url": "https://wayzyy.com/grand-prix",
      "description": "Pitch how you would make Wayzyy better than Airbnb. Wayzyy credits for every offline Grand Prix Hackathon team, and a $1,000/month build-with-us opportunity for the strongest pitch.",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/shoot',
    title: 'Come shoot with Wayzyy: join our next content party',
    description: 'We travel with a team to a BnB, shoot content, then go out for a cool dinner and exchange more ideas. Fill the form to join the next one.',
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Come shoot with Wayzyy",
      "url": "https://wayzyy.com/shoot",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/links',
    title: 'Wayzyy — all our links in one place',
    description: 'Every Wayzyy link in one place: our socials, how to reach a real person, and the app.',
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Wayzyy links",
      "url": "https://wayzyy.com/links",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/privacy',
    title: 'Privacy Policy — Wayzyy',
    description: "Wayzyy's Privacy Policy: how we collect, use, and protect your personal data, including Aadhaar and DigiLocker verification, under India's DPDP Act 2023.",
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Privacy Policy — Wayzyy",
      "url": "https://wayzyy.com/privacy",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/payment-refund',
    title: 'Payment & Refund Policy — Wayzyy',
    description: "Wayzyy's Payment & Refund Policy: how flat subscription activation, transactions, and refunds work, per RBI and Consumer Protection Act guidelines.",
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Payment & Refund Policy — Wayzyy",
      "url": "https://wayzyy.com/payment-refund",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/host-terms',
    title: 'Host Terms of Service — Wayzyy',
    description: "Wayzyy's Host Terms of Service: listing guidelines, prepaid subscription credit limits, and booking rules for hosts, governed by Indian law.",
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Host Terms of Service — Wayzyy",
      "url": "https://wayzyy.com/host-terms",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/guest-terms',
    title: 'Guest Terms of Service — Wayzyy',
    description: "Wayzyy's Guest Terms of Service: Aadhaar verification, booking rules, cancellations, and consumer protections for guests booking stays on Wayzyy.",
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Guest Terms of Service — Wayzyy",
      "url": "https://wayzyy.com/guest-terms",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/earnings-calculator',
    title: 'Airbnb Host Earnings & Payout Calculator (15.5% Fee) | Wayzyy',
    description: "Free Airbnb payout calculator for India: see what you take home after the 15.5% host fee, how much to raise your price to cover it (about 18.3%), and what you'd keep on Wayzyy.",
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Airbnb Host Earnings & Payout Calculator",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "All",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "url": "https://wayzyy.com/earnings-calculator",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/goa-host-compliance-checklist',
    title: "The Goa Host's Compliance Checklist — Wayzyy",
    description: "Free checklist for registering a Goa homestay, villa, or B&B: documents, fees, timelines, and renewal rules under the Goa Tourist Trade Rules and 2026 Dept. of Tourism order.",
    ogType: 'article',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "The Goa Host's Compliance Checklist",
      "url": "https://wayzyy.com/goa-host-compliance-checklist",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/host',
    title: 'List your property — Wayzyy',
    description: "List your property on Wayzyy directly from the web — the same platform, review process, and database hosts use on the app.",
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "List your property — Wayzyy",
      "url": "https://wayzyy.com/host",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/waitlist',
    title: 'Join Wayzyy — Waitlist',
    description: 'Hosting is live on Wayzyy today. Travelers — booking opens soon. Pick your path and get in.',
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Join Wayzyy — Waitlist",
      "url": "https://wayzyy.com/waitlist",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/waitlist/travelers',
    title: 'Traveler Waitlist — Wayzyy',
    description: "Booking for travelers isn't open yet. Join the Wayzyy waitlist and be first in when Goa stays go live.",
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Traveler Waitlist — Wayzyy",
      "url": "https://wayzyy.com/waitlist/travelers",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/policies',
    title: 'Policies — Wayzyy',
    description: "Every Wayzyy policy in one place: guest and host terms, cancellations, payments, safety, discrimination, disputes, and grievance redressal.",
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Policies — Wayzyy",
      "url": "https://wayzyy.com/policies",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/policies/cancellation',
    title: 'Cancellation Policy — Wayzyy',
    description: "Wayzyy's Cancellation Policy: the 24-hour free cancellation window, host cancellation tiers, and refund timelines.",
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Cancellation Policy — Wayzyy",
      "url": "https://wayzyy.com/policies/cancellation",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/policies/community-guidelines',
    title: 'Community Guidelines — Wayzyy',
    description: "Wayzyy's Community Guidelines: standards of conduct for guests, hosts, and event organisers across the platform.",
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Community Guidelines — Wayzyy",
      "url": "https://wayzyy.com/policies/community-guidelines",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/policies/damage-security',
    title: 'Damage & Security Policy — Wayzyy',
    description: "Wayzyy's Damage & Security Policy: guest liability for damage, the evidence-led claim process, and host safety standards.",
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Damage & Security Policy — Wayzyy",
      "url": "https://wayzyy.com/policies/damage-security",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/policies/discrimination-inclusion',
    title: 'Discrimination & Inclusion Policy — Wayzyy',
    description: "Wayzyy's Discrimination & Inclusion Policy: protected characteristics under Indian law and our zero-tolerance enforcement framework.",
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Discrimination & Inclusion Policy — Wayzyy",
      "url": "https://wayzyy.com/policies/discrimination-inclusion",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/policies/grievance-redressal',
    title: 'Grievance Redressal Policy — Wayzyy',
    description: "Wayzyy's Grievance Redressal Policy: our statutory consumer protection framework, designated Grievance Officer, and resolution timelines.",
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Grievance Redressal Policy — Wayzyy",
      "url": "https://wayzyy.com/policies/grievance-redressal",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/policies/dispute-resolution',
    title: 'Dispute Resolution Policy — Wayzyy',
    description: "Wayzyy's Dispute Resolution Policy: the three-level escalation framework for booking disagreements between hosts and guests.",
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Dispute Resolution Policy — Wayzyy",
      "url": "https://wayzyy.com/policies/dispute-resolution",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/policies/prohibited-content',
    title: 'Prohibited Content & Listings Policy — Wayzyy',
    description: "Wayzyy's Prohibited Content & Listings Policy: what listings, messages, and profile content are not allowed on the platform.",
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Prohibited Content & Listings Policy — Wayzyy",
      "url": "https://wayzyy.com/policies/prohibited-content",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/policies/review-rating',
    title: 'Review & Rating Policy — Wayzyy',
    description: "Wayzyy's Review & Rating Policy: the double-blind review system, rating categories, and the Wayzyy Verified badge.",
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Review & Rating Policy — Wayzyy",
      "url": "https://wayzyy.com/policies/review-rating",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/policies/trust-safety',
    title: 'Trust & Safety Policy — Wayzyy',
    description: "Wayzyy's Trust & Safety Policy: identity verification, communication safeguards, and fraud mitigation across the platform.",
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Trust & Safety Policy — Wayzyy",
      "url": "https://wayzyy.com/policies/trust-safety",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/blog',
    title: 'Wayzyy Blog — Villas, Vacation Rentals & Honest Travel Guides',
    description: 'Guides on booking villas in Goa, comparing Airbnb alternatives, and finding transparent, locally hosted vacation rentals in India.',
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Blog",
      "name": "Wayzyy Blog",
      "url": "https://wayzyy.com/blog",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/explore',
    title: 'App Launching Soon — Wayzyy Homestays',
    description: 'We are launching soon with over 500 hand-picked properties and 50 trusted hosts. Join the waitlist for direct booking with zero platform markup.',
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "App Launching Soon — Wayzyy Homestays",
      "url": "https://wayzyy.com/explore",
      "publisher": { "@type": "Organization", "name": "Wayzyy" }
    }
  },
  {
    path: '/airbnb-alternative',
    title: 'Airbnb Alternative in India: Apps & Sites Like Airbnb | Wayzyy',
    description: 'Airbnb charges hosts 15.5% per booking. Wayzyy charges a flat, low-cost credit instead. The host-first Airbnb alternative built for Goa.',
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Wayzyy",
      "serviceType": "Short-term rental booking platform",
      "description": "Host-first short-term rental platform for Goa villas. No per-booking commission for hosts.",
      "provider": { "@id": "https://wayzyy.com/#organization" },
      "areaServed": { "@type": "Place", "name": "Goa, India" },
      "url": "https://wayzyy.com/airbnb-alternative"
    }
  },
  {
    path: '/about',
    title: 'About Wayzyy: short-term rentals built around hosts and guests',
    description: 'Why Wayzyy exists: 0% booking commission for hosts, the full price up front for guests, and verified stays across Goa.',
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: require('./src/data/aboutSchema.json')
  },
  {
    path: '/app',
    title: 'Wayzyy App - Book Goa Villas & Stays on iPhone and Android',
    description: 'The Wayzyy app (way-zee) is live on the App Store and Google Play: verified villas and homes in Goa, the full price up front, and host tools with Airbnb calendar sync.',
    ogType: 'website',
    ogImage: '/og-image.png',
  },
  {
    path: '/about/team',
    title: 'Who is behind Wayzyy: the team and why we built it',
    description: 'Wayzyy is built by Anant Sharma and Akshay Kumar Sharma. Why we started, how we make money, and how we find hosts and guests in Goa.',
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: require('./src/data/aboutSchema.json')
  },
  {
    path: '/what-is-wayzyy',
    title: 'What is Wayzyy? — Goa\'s Zero-Commission Villa & Stay Platform',
    description: 'What is Wayzyy? Wayzyy is Goa\'s zero-commission vacation rental and stay booking platform connecting travelers directly with verified local hosts.',
    ogType: 'website',
    ogImage: '/og-image.png',
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Wayzyy",
      "legalName": "Wayzyy Technologies Private Limited",
      "url": "https://wayzyy.com",
      "logo": "https://wayzyy.com/favicon.png",
      "alternateName": ["Wayzyy Goa", "Wayzyy Stays", "Wayzyy Travel", "Wayzyy Vacation Rentals"],
      "sameAs": [
        "https://www.instagram.com/staywayzyy/",
        "https://www.linkedin.com/company/wayzyy/",
        "https://x.com/wayzyycom"
      ]
    }
  }
];


// Add blog posts to routes
blogPosts.forEach((post) => {
  const postUrl = `https://wayzyy.com/blog/${post.slug}`;
  routes.push({
    path: `/blog/${post.slug}`,
    title: post.metaTitle,
    description: post.metaDescription,
    ogType: 'article',
    ogImage: post.heroImage,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": post.title,
        "description": post.description,
        "datePublished": post.publishedDate,
        "author": {
          "@type": "Person",
          "name": "Akshay",
          "jobTitle": "Founder & Goa Stay Specialist",
          "worksFor": {
            "@type": "Organization",
            "name": "Wayzyy",
            "url": "https://wayzyy.com"
          }
        },
        "publisher": {
          "@type": "Organization",
          "name": "Wayzyy",
          "url": "https://wayzyy.com"
        },
        "url": postUrl,
        "image": `https://wayzyy.com${post.heroImage}`
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://wayzyy.com"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Blog",
            "item": "https://wayzyy.com/blog"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": post.title,
            "item": postUrl
          }
        ]
      }
    ]
  });
});

// 4. Generate folders and write files
routes.forEach((route) => {
  const dirPath = path.join(__dirname, 'dist', ...route.path.split('/').filter(Boolean));
  fs.mkdirSync(dirPath, { recursive: true });

  const canonicalUrl = `https://wayzyy.com${route.path}`;
  const fullImageUrl = route.ogImage.startsWith('http') ? route.ogImage : `https://wayzyy.com${route.ogImage}`;

  let html = templateHtml;

  // Replace title tag
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${route.title}</title>`);

  // Replace description meta tag
  html = html.replace(/<meta name="description" content="[\s\S]*?"\s*\/?>/, `<meta name="description" content="${route.description}" />`);

  // Replace og:title
  html = html.replace(/<meta property="og:title" content="[\s\S]*?"\s*\/?>/, `<meta property="og:title" content="${route.title}" />`);

  // Replace og:description
  html = html.replace(/<meta property="og:description" content="[\s\S]*?"\s*\/?>/, `<meta property="og:description" content="${route.description}" />`);

  // Replace og:type
  html = html.replace(/<meta property="og:type" content="[\s\S]*?"\s*\/?>/, `<meta property="og:type" content="${route.ogType}" />`);

  // Replace og:image
  html = html.replace(/<meta property="og:image" content="[\s\S]*?"\s*\/?>/, `<meta property="og:image" content="${fullImageUrl}" />`);

  // Replace twitter:image
  html = html.replace(/<meta name="twitter:image" content="[\s\S]*?"\s*\/?>/, `<meta name="twitter:image" content="${fullImageUrl}" />`);

  // Inject additional meta tags and scripts into head (canonical link, twitter card, twitter title, twitter description, jsonld schema)
  const jsonLdString = Array.isArray(route.jsonLd)
    ? route.jsonLd.map(item => `<script type="application/ld+json">${JSON.stringify(item)}</script>`).join('\n    ')
    : `<script type="application/ld+json">${JSON.stringify(route.jsonLd)}</script>`;

  const headInsertions = `
    <link rel="canonical" href="${canonicalUrl}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${route.title}" />
    <meta name="twitter:description" content="${route.description}" />
    <meta name="twitter:image" content="${fullImageUrl}" />
    ${jsonLdString}
  `;

  html = html.replace('</head>', `${headInsertions}\n</head>`);

  // Inject real server-rendered article markup into #root so non-JS crawlers can read it.
  // React's client-side render() replaces this on hydration for real visitors, so there's
  // no mismatch risk — it's just a one-time paint-over, same idea as SSG.
  const ssrHtml = ssrOutput[route.path];
  if (ssrHtml) {
    html = html.replace('<div id="root"></div>', `<div id="root">${ssrHtml}</div>`);
  }

  const filePath = path.join(dirPath, 'index.html');
  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`Prerendered page: ${route.path} -> ${filePath}`);
});

// 5. Inject SSR content into the root index.html (the homepage) — its meta tags are
// already correct in the base template, it just needs the real markup in #root.
if (ssrOutput['/']) {
  const rootHtml = templateHtml
    .replace('</head>', '    <link rel="canonical" href="https://wayzyy.com/" />\n</head>')
    .replace('<div id="root"></div>', `<div id="root">${ssrOutput['/']}</div>`);
  fs.writeFileSync(indexHtmlPath, rootHtml, 'utf8');
  console.log(`Prerendered page: / -> ${indexHtmlPath}`);
}

console.log('Prerendering completed successfully!');
