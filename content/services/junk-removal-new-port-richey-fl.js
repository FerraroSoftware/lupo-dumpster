import { junkItemGroups, siteConfig } from "@/lib/site-config";

const junkRemovalNewPortRichey = {
  path: "/services/junk-removal-new-port-richey-fl",
  kind: "junk",
  serviceType: "Junk removal",
  title: "Junk Removal in New Port Richey, FL | Lupo Dumpster",
  description: `Junk removal in New Port Richey, FL. Our crew lifts, loads, and hauls furniture, appliances, and clutter. Free quote first. ${siteConfig.rating.value}★ on Google.`,
  keywords: [
    "junk removal New Port Richey",
    "junk removal New Port Richey FL",
    "junk hauling New Port Richey",
    "furniture removal New Port Richey",
    "junk pickup west Pasco",
  ],
  quoteTitle: "Get a Free New Port Richey Junk Removal Quote",
  quotePlaceholder: "e.g. Old sofa, two dressers, and a garage full of boxes near Gulf Harbors",
  hero: {
    eyebrow: "Full-service junk removal · New Port Richey, FL",
    title: ["Get Your Home Back with ", "Junk Removal in New Port Richey"],
    intro:
      "Need junk removal in New Port Richey? Lupo's crew drives up from Holiday, carries out furniture, appliances, and clutter from anywhere in your home, and hauls it all away in one visit. We cover the whole New Port Richey area of west Pasco County, and a quick description or a few photos gets you a free quote before we lift a thing.",
    image: "/new-port-richey.webp",
    imageAlt: "Illustration of a palm-lined marina at sunset, representing junk removal in New Port Richey, FL",
  },
  stakes: {
    title: ["When the Stuff ", "Outlasts the Plans"],
    intro:
      "Maybe it's a parent's house near downtown, or a rental the last tenant left full. Either way, it isn't going to haul itself.",
    items: [
      { icon: "CalendarX", title: "Saturdays spent on US-19", text: "Borrowing a truck and fighting traffic to the county facility, load after load, eats every weekend you have." },
      { icon: "AlertTriangle", title: "Heavy items, narrow doors", text: "Recliners, sleeper sofas, and chest freezers don't leave a 1970s block home without a fight." },
      { icon: "BadgeDollarSign", title: "Prices that change at the curb", text: "Some haulers quote low on the phone, then raise the number once the truck is full." },
    ],
    closing: "You should get your space back without losing your weekend or your back.",
  },
  about: {
    eyebrow: "Local crew, short drive",
    title: ["A Holiday Crew That Knows ", "New Port Richey"],
    paragraphs: [
      "Our yard is in Holiday, just south of the city, so New Port Richey jobs are a short drive. We know the tight driveways near downtown, the canal lots in Gulf Harbors, and the gated entries out toward Seven Springs and Longleaf.",
      "Most homes here were built from the 1960s through the 1980s, and many have been in the same family for decades. That means heavy furniture, full closets, and garages that stopped holding cars a long time ago. We carry it all out, load it, and sweep up.",
    ],
    perfectFor: ["Downsizing moves", "Rental turnovers", "Storm-damaged furniture", "Snowbird home cleanouts", "Shed and lanai clutter", "Old hot tubs"],
    image: "/new/junk-removal-expert.webp",
    imageAlt: "Lupo crew member tossing household junk into dump trailers in a residential driveway during a New Port Richey junk removal",
  },
  values: {
    title: ["Why New Port Richey ", "Calls Lupo"],
    items: [
      { icon: "Home", title: "Minutes away, not a franchise", text: "We're a family business based in Holiday, so the people who quote your job are the ones who show up." },
      { icon: "Tag", title: "A free quote up front", text: "Text a few photos of what's going and we'll quote it before anything is scheduled." },
      { icon: "Users", title: "We do the carrying", text: "From a back bedroom near Main Street to a canal-side shed in Gulf Harbors, our crew does the lifting." },
      { icon: "Recycle", title: "Donate and recycle when we can", text: "Usable furniture and scrap metal get pulled out before the rest goes to disposal." },
    ],
  },
  proof: {
    title: ["New Port Richey Neighbors ", "Who Cleared It Out"],
    intro: "A lot of our junk removal work in west Pasco is family homes and move-outs. Here's what customers say.",
    reviewNames: ["Owen R.", "Joseph S.", "Crystal D."],
  },
  pricing: {
    title: ["Quoted by the Load, ", "Free and Before We Start"],
    intro:
      "No two New Port Richey jobs are alike. One recliner from a condo near Sims Park and a full house in Seven Springs are very different jobs, so we give you a free quote based on what you actually have.",
    factors: [
      { title: "How much of the trailer it fills", text: "Volume is the biggest factor. A few pieces is a much smaller job than a whole-house cleanout." },
      { title: "What's in the pile", text: "Heavy material like tile, concrete, or wet drywall from a flooded room costs more to dispose of than furniture." },
      { title: "How we get to it", text: "A pile in the driveway is quick. A second-floor condo or a packed attic takes more time." },
    ],
  },
  items: {
    title: ["What We Haul From ", "New Port Richey Homes"],
    groups: [
      {
        title: "Most common in New Port Richey",
        items: [
          "Couches, recliners, beds, and dressers",
          "Refrigerators, freezers, washers, and dryers",
          "Garage, shed, and attic clutter",
          "Patio and lanai furniture",
          "Storm-damaged carpet, furniture, and belongings",
          "Old hot tubs, playsets, and exercise equipment",
        ],
      },
      ...junkItemGroups.filter((g) => g.title !== "Electronics"),
    ],
  },
  story: {
    eyebrow: "Junk removal in New Port Richey, FL",
    title: "From Downtown to Gulf Harbors",
    paragraphs: [
      "New Port Richey has a little of everything. There are older bungalows near Sims Park and the Cotee River, block ranch homes in neighborhoods like Tanglewood Village and Orchid Lake, canal homes in Gulf Harbors and Sea Ranch on Gulf, and newer deed-restricted communities out toward Seven Springs and Longleaf. Each one comes with its own kind of junk, and Lupo's junk removal crew has hauled from all of them.",
      "A typical week might include a recliner and a box spring from a downtown apartment, a full garage in Magnolia Valley, and a rental turnover off US-19 where the last tenant left half their furniture behind. After hurricane season, it can mean waterlogged couches and carpet from homes near the coast.",
      "Here's how it works. You tell us what needs to go or text a few photos, we send a free quote, and our crew shows up and does the lifting. We pull out usable items and metal when we can, and the rest generally goes to Pasco County's solid waste facility on Hays Road in Shady Hills. You get your rooms back without a single trip up US-19 in a borrowed truck.",
    ],
  },
  nprText: "Planning a bigger cleanout and want to load it yourself?",
  areaLabel: "Dumpster rental",
  related: [
    { name: "Junk Removal", href: "/services/junk-removal", text: "Full-service junk removal across Pasco County and nearby Tampa Bay communities." },
    { name: "Local Dumpster Rental", href: "/services/dumpster-rental-new-port-richey-fl", text: "Rather load at your own pace? Get a free quote on a dumpster for your New Port Richey driveway." },
    { name: "Hoarding & Estate Cleanup", href: "/services/hoarding-cleanup", text: "Discreet, respectful cleanouts for families handling a parent's home or an estate." },
  ],
  posts: [
    { title: "Junk Removal: How It Works, Costs, and Tips", href: "/blog/ultimate-guide-to-junk-removal" },
    { title: "Haul Junk Away: Your Guide to Junk Hauling", href: "/blog/haul-junk-away-your-guide-to-decluttering" },
    { title: "How to Rent a Dumpster: Step-by-Step Tips", href: "/blog/how-to-rent-a-dumpster-tips-tricks-and-advice" },
  ],
  faqTitle: ["New Port Richey Junk Removal ", "FAQs"],
  faqs: [
    {
      q: "How much does junk removal cost in New Port Richey?",
      a: `It depends on how much there is, what it is, and how easy it is to reach. Text or email a few photos and we'll send a free, no-obligation quote before anything is scheduled. Call or text ${siteConfig.phone}, or request your quote online.`,
    },
    {
      q: "How soon can you get to my New Port Richey home?",
      a: "We're based in Holiday, a short drive south, so we can often come the same day or the next. It depends on the schedule, so call and we'll give you the earliest opening.",
    },
    {
      q: "Do you serve Gulf Harbors, Seven Springs, and areas outside city limits?",
      a: "Yes. We work all over the New Port Richey area, inside city limits and in the unincorporated neighborhoods around it, including Gulf Harbors, Seven Springs, Longleaf, and Heritage Lake.",
    },
    {
      q: "Can you haul furniture that got wet in a storm or flood?",
      a: "Yes. Wet couches, mattresses, and carpet are much heavier than dry ones, which can affect the quote, so mention it when you send photos. Call early after a storm, since demand jumps along the coast.",
    },
    {
      q: "Should I hire junk removal or rent a dumpster?",
      a: `Hire junk removal if you want us to do the lifting or you only have a few heavy items. Rent a dumpster if you'd rather load it yourself over a few days, and ask us for a free dumpster quote.`,
    },
  ],
  ctaText: "Tell us what needs to go from your New Port Richey home and get a free quote. Our crew does the lifting.",
  verify: [
    "Drive time from the Holiday yard to New Port Richey (copy says 'a short drive')",
    "NPR junk loads generally go to Pasco County's solid waste facility on Hays Road, Shady Hills",
    "Neighborhood names used (Tanglewood Village, Orchid Lake, Magnolia Valley, Sea Ranch on Gulf, Heritage Lake, Longleaf, Seven Springs, Gulf Harbors) are correctly tied to New Port Richey and are areas Lupo serves",
    "Sims Park and the Cotee River as downtown NPR landmarks",
    "Crew hauls storm/flood-soaked furniture and carpet",
    "Hot tubs, playsets, and exercise equipment are accepted",
  ],
};

export default junkRemovalNewPortRichey;
