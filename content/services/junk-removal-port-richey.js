import { junkItemGroups, siteConfig } from "@/lib/site-config";

const junkRemovalPortRichey = {
  path: "/services/junk-removal-port-richey",
  kind: "junk",
  serviceType: "Junk removal",
  title: "Junk Removal in Port Richey, FL | Lupo Dumpster",
  description: `Junk removal in Port Richey, FL. We haul furniture, appliances, and storm-soaked items from canal homes and mobile homes. Free quote first. ${siteConfig.rating.value}★ on Google.`,
  keywords: [
    "junk removal Port Richey",
    "junk removal Port Richey FL",
    "junk hauling Port Richey",
    "mobile home cleanout Port Richey",
    "storm debris junk removal Port Richey",
  ],
  quoteTitle: "Get a Free Port Richey Junk Removal Quote",
  quotePlaceholder: "e.g. Wet carpet and a sofa from a canal home, plus a shed full of old gear",
  hero: {
    eyebrow: "Full-service junk removal · Port Richey, FL",
    title: ["Clear Out the Clutter with ", "Junk Removal in Port Richey"],
    intro:
      "Lupo offers junk removal in Port Richey, FL, the small waterfront city where the Cotee River meets the Gulf in west Pasco County. Our crew carries out furniture, appliances, and clutter from canal homes, manufactured homes, and condos, then hauls it all away. Send a quick description or photos for a free quote before we start.",
    image: "/port-richey.webp",
    imageAlt: "Illustration of a Gulf coast waterfront at sunset, representing junk removal in Port Richey, FL",
  },
  stakes: {
    title: ["Waterfront Living ", "Means Stuff Piles Up"],
    intro: "Between storm season, seasonal residents, and small lots, junk in Port Richey has a way of sticking around.",
    items: [
      { icon: "Home", title: "Small lots, no room to stage", text: "Narrow canal lots and mobile home sites don't leave much space for a pile while you wait on a hauler." },
      { icon: "AlertTriangle", title: "Storm-soaked belongings", text: "After surge flooding, wet furniture and carpet need to go quickly, before mold sets in." },
      { icon: "CalendarX", title: "Seasonal homes left full", text: "Snowbird homes and seasonal rentals often need a full turnover in a short window." },
    ],
    closing: "One call gets it handled, without hauling it yourself.",
  },
  about: {
    eyebrow: "Port Richey, not just New Port Richey",
    title: ["Junk Removal for ", "Port Richey's Waterfront Homes"],
    paragraphs: [
      "Port Richey is its own city, separate from New Port Richey, and it's small: a stretch along US-19 and a web of canal-front streets running out toward the Gulf. Plenty of homes with a Port Richey mailing address, in places like Jasmine Lakes, Embassy Hills, and Regency Park, actually sit in unincorporated Pasco County. We serve all of them.",
      "Homes here are a mix of block houses on canals, raised homes, manufactured home communities, and older condos. That means tight driveways, steps up to the front door, and sheds or carports full of things nobody uses anymore. Our crew is used to working around all of it.",
    ],
    perfectFor: ["Storm and surge cleanup", "Mobile home cleanouts", "Seasonal rental turnovers", "Shed and carport clutter", "Moving or downsizing", "Patio and lanai furniture"],
    image: "/trailer-2.webp",
    imageAlt: "Lupo pickup truck and dump trailers parked at a home for a junk removal job near Port Richey, FL",
  },
  values: {
    title: ["Why Port Richey ", "Calls a Local Crew"],
    items: [
      { icon: "Route", title: "Close to home", text: "We're based in Holiday, a straight run up US-19, not driving in from across the bay." },
      { icon: "Tag", title: "Free quote first", text: "Text photos of what's going and get a free, upfront quote before anything is scheduled." },
      { icon: "Users", title: "Tight spaces, handled", text: "Raised homes, narrow side yards, and mobile home steps are routine for our crew." },
      { icon: "Recycle", title: "Metal pulled for recycling", text: "Old grills, bikes, and appliances are separated for scrap whenever we can." },
    ],
  },
  proof: {
    title: ["What West Pasco ", "Customers Say"],
    intro: "Port Richey jobs are often quick turnarounds. Customers tell us showing up on time matters most.",
    reviewNames: ["Brian O.", "Joseph S.", "David C."],
  },
  pricing: {
    title: ["Free Quotes for ", "Port Richey Jobs"],
    intro:
      "We quote junk removal in Port Richey by what we're hauling and how we get to it. Text photos for a free quote before anything is scheduled.",
    factors: [
      { title: "Volume", text: "How much of the trailer your items fill. A few pieces is a far smaller job than a full mobile home cleanout." },
      { title: "Weight and material", text: "Waterlogged furniture, carpet, and drywall weigh much more than dry belongings and cost more to dispose of." },
      { title: "Access", text: "Items at the curb load fast. Raised homes, upstairs condos, and back sheds on a canal lot take more time." },
    ],
  },
  items: {
    title: ["What We Haul ", "in Port Richey"],
    groups: [
      {
        title: "Most common in Port Richey",
        items: [
          "Furniture, mattresses, and box springs",
          "Appliances, including old fridges and freezers",
          "Storm-damaged carpet, drywall, and furniture",
          "Patio furniture, grills, and lanai items",
          "Shed and carport clutter",
          "Old fishing gear, bikes, and outdoor equipment",
        ],
      },
      ...junkItemGroups.filter((g) => g.title !== "Electronics"),
    ],
  },
  story: {
    eyebrow: "Junk removal in Port Richey, FL",
    title: "From the Cotee River to US-19",
    paragraphs: [
      "Port Richey is a small city with a lot of water. It sits where the Cotee River runs into the Gulf, with canal homes, waterfront restaurants, and Werner-Boyce Salt Springs State Park just up the road. It's a great place to live, and it's also a place where junk builds up in sheds, carports, and spare rooms.",
      "Lupo's junk removal crew works all over the Port Richey area, inside city limits and in the unincorporated neighborhoods around it, like Jasmine Lakes, Embassy Hills, and Regency Park. We empty manufactured homes for families, turn over seasonal rentals between tenants, and haul away surge-soaked furniture and carpet after storms like Hurricane Helene in 2024.",
      "It's simple. Tell us what needs to go, or text a few photos, and we'll give you a free quote. Our crew comes up from Holiday, does all the lifting, and sweeps up before we leave. Usable items and metals are set aside when we can, and the rest generally goes to Pasco County's solid waste facility on Hays Road in Shady Hills. If you'd rather load things yourself over a few days, we can drop off a dumpster instead. Ask for a free quote.",
    ],
  },
  nprText: "Want to load it yourself? We deliver dumpsters to Port Richey too.",
  areaLabel: "Dumpster rental",
  related: [
    { name: "Junk Removal", href: "/services/junk-removal", text: "Full-service junk removal across Pasco County and nearby Tampa Bay communities." },
    { name: "Local Dumpster Rental", href: "/services/dumpster-rental-port-richey-fl", text: "Rather load it yourself? We deliver dumpsters across Port Richey from our Holiday yard. Free quote, no surprise fees." },
    { name: "Appliance Removal", href: "/services/appliance-removal", text: "Old fridges, freezers, washers, and dryers carried out and recycled when possible." },
  ],
  posts: [
    { title: "Junk Removal: How It Works, Costs, and Tips", href: "/blog/ultimate-guide-to-junk-removal" },
    { title: "Haul Junk Away: Your Guide to Junk Hauling", href: "/blog/haul-junk-away-your-guide-to-decluttering" },
    { title: "Affordable Dumpster Rental: How to Save Money", href: "/blog/affordable-dumpster-rental" },
  ],
  faqTitle: ["Port Richey Junk Removal ", "FAQs"],
  faqs: [
    {
      q: "How much does junk removal cost in Port Richey?",
      a: `It depends on how much there is, what it is, and how easy it is to reach. Wet, storm-damaged items weigh more. Send photos and we'll give you a free, upfront quote first. Call or text ${siteConfig.phone}, or request one online.`,
    },
    {
      q: "Do you serve Jasmine Lakes, Embassy Hills, and other Port Richey addresses?",
      a: "Yes. We work inside Port Richey city limits and in the unincorporated neighborhoods with Port Richey addresses, including Jasmine Lakes, Embassy Hills, and Regency Park.",
    },
    {
      q: "Can you clear out a mobile or manufactured home?",
      a: "Yes. We can empty the home, the shed, and the carport. We don't remove or demolish the home itself.",
    },
    {
      q: "Do you help after hurricanes and storm surge?",
      a: "Yes. Call as early as you can. Demand jumps along the coast after a storm, and we book Port Richey cleanups in the order calls come in.",
    },
    {
      q: "Can you get to raised homes and narrow canal lots?",
      a: "Yes. We carry items down stairs and out narrow side yards. Mention stairs or long carries when you send photos so we bring enough hands.",
    },
    {
      q: "Do you rent dumpsters in Port Richey too?",
      a: "Yes. If you'd rather load it yourself, get a free quote on a dumpster. It covers delivery, pickup, and disposal up to the weight limit. See our New Port Richey dumpster page for sizes.",
    },
  ],
  ctaText: "Tell us what needs to go from your Port Richey home and get a free quote. Our crew does the lifting and the hauling.",
  verify: [
    "Drive time from the Holiday yard to Port Richey (copy avoids a number; says 'a straight run up US-19')",
    "Jasmine Lakes, Embassy Hills, and Regency Park have Port Richey mailing addresses but are unincorporated Pasco",
    "Werner-Boyce Salt Springs State Park is 'just up the road' from Port Richey",
    "Port Richey sits where the Cotee (Pithlachascotee) River meets the Gulf",
    "Lupo did post-Hurricane Helene (2024) surge cleanups in the Port Richey area",
    "Mobile home cleanouts offered (contents, shed, carport), but not removal of the home itself",
    "Port Richey junk loads generally go to Pasco County's Hays Road facility (Shady Hills)",
    "Hero image /port-richey.webp is an AI-style illustration, not a real photo of Port Richey; consider a real photo",
  ],
};

export default junkRemovalPortRichey;
