import { siteConfig } from "@/lib/site-config";

// TODO(D11): have Alex confirm recurring/scheduled pickups, invoicing or net terms for businesses, and after-hours drops.
const commercialDumpsterRental = {
  path: "/services/commercial-dumpster-rental",
  kind: "rental",
  serviceType: "Commercial dumpster rental",
  title: "Commercial Dumpster Rental in Pasco County, FL | Lupo",
  description: "Commercial dumpster rental for businesses, property managers, and HOAs in Pasco County, FL. Drops scheduled around your hours. Get a free quote.",
  keywords: [
    "commercial dumpster rental",
    "commercial dumpster rental near me",
    "business dumpster rental Pasco County",
    "commercial dumpster rental Land O' Lakes",
    "commercial dumpster rental Spring Hill",
    "property management dumpster rental",
  ],
  hero: {
    eyebrow: "For businesses & property managers · Pasco County, FL",
    title: ["Keep the Business Running with ", "Commercial Dumpster Rental"],
    intro:
      "Lupo drops a dump trailer at your shop, office, rental unit, or lot when it works for your schedule, and hauls it away when the job is done. You get a free, upfront quote that covers delivery, pickup, and disposal up to the weight limit, so it's easy to approve. Delivery is often possible the same day.",
    image: "/waste-management.webp",
    imageAlt: "Lupo dump trailer parked in a commercial lot in Pasco County, FL",
  },
  stakes: {
    title: ["A Cleanout Shouldn't ", "Shut You Down"],
    intro: "When a business has a big cleanout or a renovation, the debris has to go somewhere, and it can't get in the way of customers or tenants.",
    items: [
      { icon: "CalendarX", title: "Overflowing bins", text: "Your regular trash service isn't built for a remodel, a unit turnover, or a warehouse purge. Overflow brings complaints and code notices." },
      { icon: "Clock", title: "Drops at the wrong time", text: "A truck blocking the lot during business hours costs you customers. The trailer needs to arrive when it won't get in the way." },
      { icon: "BadgeDollarSign", title: "A bill nobody expected", text: "Surprise fees make it hard to get the job approved and harder to bill back to an owner or tenant." },
    ],
    closing: "You run the business. We'll get the debris out of the way.",
  },
  about: {
    eyebrow: "Built for business jobs",
    title: ["On Your Schedule, ", "Out of Your Way"],
    paragraphs: [
      "Tell us where the trailer can sit and when it can't be in the way, and we'll plan the drop around your hours. Our low-profile trailers fit in a parking space, beside a loading door, or in a driveway, and we set them on protective boards to protect the pavement.",
      "We handle one-time projects for property managers, store owners, offices, and HOAs: tenant turnovers, office moves, store remodels, storage cleanouts, and storm cleanup. Need another trailer when the first one fills? Call or text the owners directly and we'll line up the next drop.",
    ],
    perfectFor: ["Rental unit and apartment turnovers", "Office and retail cleanouts", "Store and restaurant remodels", "Warehouse and storage purges", "HOA and common-area cleanups", "Storm debris on business property"],
    image: "/dump-trailers.webp",
    imageAlt: "Lupo dump trailer with wood side boards set up for a large cleanout",
  },
  values: {
    title: ["Why Businesses ", "Call Lupo"],
    items: [
      { icon: "Clock", title: "Drops around your hours", text: "Early, before opening, or between tenants. Tell us when the trailer can't be in the way and we'll plan around it." },
      { icon: "Tag", title: "Easy to approve", text: "Your free quote includes delivery, pickup, and disposal up to the weight limit, so it's simple to sign off or bill back." },
      { icon: "Building2", title: "Fits tight lots", text: "Low-profile trailers fit in a parking space or beside a loading door without taking over the lot." },
      { icon: "Users", title: "One number for every property", text: "Managing more than one property? Call or text the owners directly and we'll handle each job." },
    ],
  },
  proof: {
    title: ["Customers Who ", "Keep Calling Back"],
    intro: "Our customers say the same thing: honest quotes, and we show up when we say we will.",
    reviewNames: ["Joseph S.", "David C.", "Brian O."],
  },
  items: {
    eyebrow: "What can go",
    title: ["What Goes in a ", "Commercial Dumpster"],
    intro: "Tell us what you're throwing out before it goes in, especially anything heavy like concrete or tile, so we can keep you under the weight limit.",
    accepted: [
      "Office furniture, desks, and cubicles",
      "Shelving, fixtures, and display racks",
      "Carpet, flooring, and ceiling tile",
      "Drywall, wood, and remodel debris",
      "Old inventory and cardboard",
      "Tenant-left furniture and junk",
    ],
  },
  story: {
    eyebrow: "Commercial dumpster rental in Pasco County, FL",
    title: "How to Plan a Commercial Dumpster Rental",
    paragraphs: [
      "Start with where the trailer can sit. A parking space, a spot beside the loading door, or a driveway at a rental unit all work. If it has to go on the street or a right-of-way, check with the city or county first. Then pick a drop time that keeps it out of the way of customers, tenants, and deliveries.",
      "Size it by the job. The 10-yard (2 tons included) handles a single unit turnover or a small office cleanout. The 15-yard (3 tons) fits most store remodels and larger cleanouts. The 20-yard (4 tons) is the pick for warehouse purges and multi-unit jobs. Heavy debris like concrete, tile, or wet carpet fills the weight limit faster, so tell us about it up front.",
      `Lupo is a family-owned company in Holiday, FL, serving businesses and property managers across Pasco, Pinellas, Hernando, and North Hillsborough, including Land O' Lakes, Wesley Chapel, and Spring Hill. Call or text ${siteConfig.phone} with the address, the job, and when you need it, or pick a size below. You'll have a free, upfront quote and a delivery date.`,
    ],
  },
  related: [
    { name: "Construction Dumpsters", href: "/services/construction-dumpster-rental", text: "Remodels, framing, drywall, and demo debris for contractors on any kind of job." },
    { name: "Roofing Dumpsters", href: "/services/roofing-dumpster-rental", text: "Sizing by shingle weight and drops before tear-off day, for roofers and re-roofs." },
    { name: "Junk Removal", href: "/services/junk-removal", text: "Rather not load it yourself? Our crew hauls it out and cleans up." },
  ],
  posts: [
    { title: "Dumpster Permits in Pasco County", href: "/blog/dumpster-permit-pasco-county" },
    { title: "Moving Out? A Cleanout Guide", href: "/blog/moving-out-cleanout-guide" },
    { title: "What Can't Go in a Dumpster", href: "/blog/what-cant-go-in-a-dumpster" },
  ],
  faqTitle: ["Commercial Dumpster ", "FAQs"],
  faqs: [
    {
      q: "Do you rent dumpsters to businesses?",
      a: "Yes. Property managers, store owners, offices, HOAs, and contractors can book a trailer anywhere we serve in Pasco, Pinellas, Hernando, and North Hillsborough.",
    },
    {
      q: "How much does a commercial dumpster rental cost?",
      a: `It depends on the size, the weight of the debris, and how long you need it. Call or text ${siteConfig.phone} or request a free quote online and we'll give you an upfront price that includes delivery, pickup, and disposal up to the weight limit.`,
    },
    {
      q: "Can you drop the dumpster before we open?",
      a: "Tell us when the trailer can't be in the way and we'll plan the drop around it. That can mean an early-morning drop or one scheduled between tenants.",
    },
    {
      q: "Will the trailer fit in our parking lot?",
      a: "Usually. Our low-profile trailers fit in a parking space or beside a loading door. Send us a photo of the spot if you're not sure.",
    },
    {
      q: "Can I get more than one dumpster for a big job?",
      a: "Yes. Call or text us and we'll line up a second trailer or a swap when the first one fills.",
    },
    {
      q: "Do I need a permit for a commercial dumpster?",
      a: "Usually not if it sits on your property or in your lot. If it has to go on the street or right-of-way, check with the city or county first.",
    },
  ],
};

export default commercialDumpsterRental;
