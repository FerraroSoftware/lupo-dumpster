import { siteConfig } from "@/lib/site-config";

// TODO(D10): have Alex confirm the per-square sizing guide, tile-roof handling, and swap timing.
const roofingDumpsterRental = {
  path: "/services/roofing-dumpster-rental",
  kind: "rental",
  serviceType: "Roofing dumpster rental",
  title: "Roofing Dumpster Rental in Pasco County, FL | Lupo",
  description: "Roofing dumpster rental for roofers and re-roofs in Pasco County, FL. Low-profile trailers sized by shingle weight, often same day. Get a free quote.",
  keywords: [
    "roofing dumpster rental",
    "roofing dumpster rental near me",
    "dumpster for roof replacement",
    "roofer dumpster rental Pasco County",
    "shingle dumpster rental",
  ],
  hero: {
    eyebrow: "For roofers & re-roofs · Pasco County, FL",
    title: ["Tear Off Without the Mess with ", "Roofing Dumpster Rental"],
    intro:
      "Lupo drops a low-profile dump trailer in the driveway before your crew starts the tear-off and hauls it away when the roof is done. We size it by shingle weight, not guesswork, and you get a free, upfront quote that covers delivery, pickup, and disposal up to the weight limit. Delivery is often possible the same day.",
    image: "/new/roofing-dumpster.webp",
    imageAlt: "Lupo dump trailer in a driveway ready for a roof tear-off in Pasco County, FL",
  },
  stakes: {
    title: ["Shingles Are Heavy. ", "Delays Are Expensive."],
    intro: "On tear-off day, the dumpster is either ready or it's holding up the whole crew.",
    items: [
      { icon: "HardHat", title: "A crew waiting on a dumpster", text: "Shingles come off fast. If the trailer isn't there at 7 AM, the crew stands around or piles debris on the lawn." },
      { icon: "Container", title: "Overweight before it's full", text: "Shingles hit the weight limit long before the trailer looks full. The wrong size means a second haul." },
      { icon: "AlertTriangle", title: "Nails and granules everywhere", text: "A pile on the grass leaves nails in the lawn and granules in the pool long after the crew leaves." },
    ],
    closing: "You handle the roof. We'll handle where the old one goes.",
  },
  about: {
    eyebrow: "Built for roof jobs",
    title: ["Right Next to the House, ", "Ready Before the Crew"],
    paragraphs: [
      "Our trailers are low-profile, so your crew can toss shingles straight off the roof edge or carry them a few steps from the ladder. We back it into the driveway as close to the house as is safe, set it on protective boards, and have it in place before tear-off day.",
      "Roofing debris is one of the heaviest loads we haul. Asphalt shingles, felt, and wet decking add up fast, so we ask about the roof size, the number of layers, and the material before we pick the trailer. Tile and multi-layer roofs need a plan up front, and we'll tell you honestly if the job needs more than one haul.",
    ],
    perfectFor: ["Full shingle tear-offs", "Re-roofs after storm damage", "Insurance-required replacements", "Flat and low-slope roofs", "Metal roof replacements", "Decking and fascia repairs"],
    image: "/trailer-4.webp",
    imageAlt: "Low-profile Lupo dump trailer set on protective boards for a roofing job",
  },
  values: {
    title: ["Why Roofers ", "Call Lupo"],
    items: [
      { icon: "Clock", title: "On site before tear-off", text: "Tell us the start date and we'll have the trailer in place, usually the day before or first thing that morning." },
      { icon: "Ruler", title: "Sized by weight", text: "We match the trailer to your squares, layers, and material, so you're not stuck with an overweight load." },
      { icon: "Tag", title: "Easy to bid", text: "Your free quote includes delivery, pickup, and disposal up to the weight limit, so the number goes straight into your estimate." },
      { icon: "Users", title: "One call for every job", text: "Running jobs back to back? Call or text the owners directly and we'll line up the next drop with you." },
    ],
  },
  proof: {
    title: ["Contractors Who ", "Keep Calling Back"],
    intro: "Contractors and homeowners say the same thing: honest quotes, and we show up when we say we will.",
    reviewNames: ["Kerry S.", "Joseph S.", "David C."],
  },
  items: {
    eyebrow: "What can go",
    title: ["What Goes in a ", "Roofing Dumpster"],
    intro: "Tell us about tile, a second layer of shingles, or anything other than shingles before you load it, so we can keep you under the weight limit.",
    accepted: [
      "Asphalt shingles (one or two layers)",
      "Felt and synthetic underlayment",
      "Rotted plywood and OSB decking",
      "Drip edge, flashing, and gutters",
      "Fascia, soffit, and trim boards",
      "Metal roofing panels",
    ],
  },
  story: {
    eyebrow: "Roofing dumpster rental in Pasco County, FL",
    title: "How to Size a Dumpster for a Roof",
    paragraphs: [
      "Pick by weight, not by how much space you think you need. As a rough guide for a single layer of asphalt shingles, the 10-yard (2 tons included) handles sheds, porches, and small roofs. The 15-yard (3 tons) fits smaller homes and single-layer tear-offs. The 20-yard (4 tons) is the usual pick for a full-house roof replacement. A second layer roughly doubles the debris, and wet decking adds more.",
      "Florida roofs have a few twists. Concrete and clay tile are far heavier than shingles, so a tile tear-off almost always needs a plan for more than one haul. After a storm, insurance re-roofs pile up across Pasco County and trailers book fast, so call as soon as you have a start date. Metal roofs are lighter but bulky, and long panels should be cut to fit.",
      `Lupo is a family-owned company in Holiday, FL, serving roofers and homeowners across Pasco, Pinellas, Hernando, and North Hillsborough. Call or text ${siteConfig.phone} with the roof size, the number of layers, and the material, or pick a size below. You'll have a free, upfront quote and a delivery date.`,
    ],
  },
  related: [
    { name: "20-Yard Dumpster", href: "/services/20-yard-dump-trailer", text: "Our largest trailer and the usual pick for full-house tear-offs, with 4 tons included." },
    { name: "Construction Dumpsters", href: "/services/construction-dumpster-rental", text: "Remodels, framing, drywall, and demo debris for contractors on any kind of job." },
    { name: "Sizes & Free Quotes", href: "/dumpster-rental-pricing", text: "Compare every size, see what's included, and get a quote." },
  ],
  posts: [
    { title: "Dumpster Rental for Roof Replacement", href: "/blog/roof-replacement-dumpster-rental" },
    { title: "Storm Debris Cleanup After a Hurricane", href: "/blog/storm-debris-cleanup-after-hurricane" },
    { title: "Will a Dumpster Damage My Driveway?", href: "/blog/will-a-dumpster-damage-my-driveway" },
  ],
  faqTitle: ["Roofing Dumpster ", "FAQs"],
  faqs: [
    {
      q: "What size dumpster do I need for a roof replacement?",
      a: "Most full-house shingle tear-offs need the 20-yard, with 4 tons included. Smaller homes or single-layer jobs may fit the 15-yard. Tell us the number of squares, layers, and the material, and we'll recommend the size.",
    },
    {
      q: "How much does a roofing dumpster cost?",
      a: `It depends on the size, the weight of the roof, and how long you need it. Call or text ${siteConfig.phone} or request a free quote online and we'll give you an upfront price that includes delivery, pickup, and disposal up to the weight limit.`,
    },
    {
      q: "Can you drop the dumpster before the crew arrives?",
      a: "Yes. Give us the tear-off date and we'll have the trailer in place, usually the day before or first thing that morning.",
    },
    {
      q: "Can tile roofing go in the dumpster?",
      a: "Ask us first. Concrete and clay tile are much heavier than shingles, so a tile roof usually needs more than one haul. We'll plan it with you before tear-off.",
    },
    {
      q: "Will the dumpster damage the driveway?",
      a: "We set every trailer on protective boards to spread the weight. Our low-profile trailers are also easier on driveways than a tall roll-off.",
    },
    {
      q: "Do I need a permit for a roofing dumpster?",
      a: "Usually not if it sits in the driveway or on the property. If it has to go on the street or right-of-way, check with the city or county first. The roofing permit itself is separate and is the roofer's responsibility.",
    },
  ],
};

export default roofingDumpsterRental;
