import { junkItemGroups, siteConfig } from "@/lib/site-config";

const junkRemovalPalmHarbor = {
  path: "/services/junk-removal-palm-harbor",
  kind: "junk",
  serviceType: "Junk removal",
  title: "Junk Removal in Palm Harbor, FL | Lupo Dumpster",
  description: `Junk removal in Palm Harbor, FL. We lift, load, and haul furniture, appliances, and cleanout junk in north Pinellas. Free quote first. ${siteConfig.rating.value}★ on Google.`,
  keywords: [
    "junk removal Palm Harbor",
    "junk removal Palm Harbor FL",
    "junk hauling Palm Harbor",
    "furniture removal Palm Harbor",
    "junk removal north Pinellas",
  ],
  quoteTitle: "Get a Free Palm Harbor Junk Removal Quote",
  quotePlaceholder: "e.g. Second-floor villa: sofa, two beds, and lanai furniture",
  hero: {
    eyebrow: "Full-service junk removal · Palm Harbor, FL",
    title: ["Reclaim Your Space with ", "Junk Removal in Palm Harbor"],
    intro:
      "Lupo provides junk removal in Palm Harbor, FL, and across north Pinellas County. From Ozona and Crystal Beach to Lansbrook and the golf communities near Innisbrook, our crew carries out furniture, appliances, and clutter and hauls it all away. We're based just up US-19 in Holiday, and a few photos get you a free quote first.",
    image: "/palm-harbor.webp",
    imageAlt: "Illustration of a palm-lined waterfront at sunset, representing junk removal in Palm Harbor, FL",
  },
  stakes: {
    title: ["Nice Neighborhoods, ", "Strict Rules"],
    intro: "In a lot of Palm Harbor communities, a pile at the curb can draw a letter from the HOA before the week is out.",
    items: [
      { icon: "ClipboardCheck", title: "HOA and deed restrictions", text: "Many subdivisions limit how long junk, trailers, or bulk items can sit out where neighbors can see them." },
      { icon: "Building2", title: "Condos and villas", text: "Carrying a sofa down a stairwell or out of a second-floor villa is more than most people want to take on." },
      { icon: "CalendarX", title: "Downsizing on a deadline", text: "Moving to a smaller home or a 55+ community often means clearing a whole house in a few days." },
    ],
    closing: "You need it gone quickly and quietly, without breaking any rules.",
  },
  about: {
    eyebrow: "North Pinellas junk removal",
    title: ["A Short Drive Down US-19, ", "Right to Your Door"],
    paragraphs: [
      "Palm Harbor isn't a city. It's an unincorporated community in north Pinellas County, stretching from the small waterfront neighborhoods of Ozona and Crystal Beach on St. Joseph Sound east toward Lake Tarpon. Our yard in Holiday is just up US-19, so getting to you is easy.",
      "Homes here range from older bungalows in Old Palm Harbor near the Pinellas Trail, to 1980s and '90s subdivisions, to planned lake and golf communities like Lansbrook and Highland Lakes. A lot of our Palm Harbor work is downsizing, condo and villa cleanouts, and clearing lanais and garages before a home goes on the market.",
    ],
    perfectFor: ["Downsizing moves", "Condo and villa cleanouts", "Pre-listing cleanouts", "Lanai and pool-area furniture", "Old hot tubs", "Estate cleanouts"],
    image: "/trailer-1.webp",
    imageAlt: "Lupo dump trailer of furniture and junk being unloaded at a disposal facility, the last step of a Palm Harbor junk removal",
  },
  values: {
    title: ["Junk Removal That ", "Respects the Neighborhood"],
    items: [
      { icon: "Truck", title: "Nothing left at the curb", text: "We load straight from your home or garage onto our trailer, so there's no pile waiting for pickup day." },
      { icon: "Tag", title: "Free quote before we schedule", text: "Send a few photos and you'll know your price before anything is booked." },
      { icon: "KeyRound", title: "Ready for gates and elevators", text: "Gated entries, stairwells, and condo elevators are part of the job in Palm Harbor, and we plan for them." },
      { icon: "Home", title: "Family-run from Holiday", text: "You deal with Alex and Amanda's crew, not a franchise call center in another state." },
    ],
  },
  proof: {
    title: ["Why Neighbors ", "Recommend Lupo"],
    intro: "From single-item pickups to full home cleanouts, here's what customers across the area say.",
    reviewNames: ["Kerry S.", "Crystal D.", "Owen R."],
  },
  pricing: {
    title: ["Free, Upfront Quotes for ", "Palm Harbor Homes"],
    intro:
      "Every Palm Harbor junk removal quote is based on what we haul and how hard it is to reach. Send a quick description or a few photos and you'll get a free quote before anything is scheduled.",
    factors: [
      { title: "How much there is", text: "A single sofa from a villa is a much smaller job than a full house before a move to a 55+ community." },
      { title: "What it is", text: "Heavy items like hot tubs, pavers, and old tile cost more to handle and dispose of than boxes or furniture." },
      { title: "Access and building rules", text: "Upstairs condos, long elevator carries, and communities with set work hours take more planning." },
    ],
  },
  items: {
    title: ["What We Haul ", "Away in Palm Harbor"],
    groups: [
      {
        title: "Most common in Palm Harbor",
        items: [
          "Furniture, beds, and mattresses",
          "Appliances and old electronics",
          "Lanai and pool furniture",
          "Garage and closet clutter",
          "Hot tubs and exercise equipment",
          "Small remodel and yard debris",
        ],
      },
      ...junkItemGroups.filter((g) => g.title !== "Electronics"),
    ],
  },
  story: {
    eyebrow: "Junk removal in Palm Harbor, FL",
    title: "From Ozona to Lake Tarpon",
    paragraphs: [
      "Palm Harbor doesn't have a city government of its own, but it has plenty of character. There's Old Palm Harbor along the Pinellas Trail, the waterfront streets of Ozona and Crystal Beach on St. Joseph Sound, the Innisbrook golf resort off US-19, and the lakefront neighborhoods of Lansbrook near Lake Tarpon.",
      "That variety shows up in the junk removal jobs we get. One day it's a recliner and a dresser from a second-floor villa. The next, it's a whole house in Highland Lakes being cleared after a move, or a lanai full of sun-faded patio furniture in a subdivision that won't let anything sit at the curb.",
      "Lupo makes it easy. Tell us what needs to go, and we'll give you a free quote before we schedule. Our crew comes down from Holiday, does all the lifting, loads straight onto the trailer, and sweeps up before we leave. Usable items and metals are set aside when we can. The rest generally goes to Pinellas County's Solid Waste disposal complex on 114th Avenue North in St. Petersburg. If you'd rather load it yourself, we deliver dumpsters to Palm Harbor too, and that quote is free as well.",
    ],
  },
  nprText: "Have a project just north of the county line in Pasco?",
  areaLabel: "Dumpster rental",
  related: [
    { name: "Junk Removal", href: "/services/junk-removal", text: "Full-service junk removal across Pasco County, Pinellas, and nearby Tampa Bay communities." },
    { name: "Local Dumpster Rental", href: "/services/dumpster-rental-palm-harbor", text: "Prefer to load it yourself? Get a free quote on a dumpster for your Palm Harbor driveway." },
    { name: "Furniture Removal", href: "/services/furniture-removal", text: "Sofas, sectionals, recliners, and bedroom sets carried out of homes, condos, and villas." },
  ],
  posts: [
    { title: "Junk Removal: How It Works, Costs, and Tips", href: "/blog/ultimate-guide-to-junk-removal" },
    { title: "Estate Cleanout Services: A Step-by-Step Guide", href: "/blog/complete-guide-to-estate-cleanout-services" },
    { title: "Affordable Dumpster Rental: How to Save Money", href: "/blog/affordable-dumpster-rental" },
  ],
  faqTitle: ["Palm Harbor Junk Removal ", "FAQs"],
  faqs: [
    {
      q: "How much does junk removal cost in Palm Harbor?",
      a: `It depends on how much there is, what it is, and how hard it is to reach. Send a few photos and we'll give you a free quote, covering the carry-out, hauling, and disposal, before we schedule. Call or text ${siteConfig.phone} or ask online.`,
    },
    {
      q: "Do you serve all of Palm Harbor, including Ozona and Crystal Beach?",
      a: "Yes. We work throughout Palm Harbor, from Ozona and Crystal Beach on the water to Lansbrook, Highland Lakes, and the neighborhoods along US-19.",
    },
    {
      q: "Can you work within my HOA or condo rules?",
      a: "Yes. Tell us about work hours, gate access, or elevator reservations, and we'll schedule around them. We load straight onto our trailer, so nothing sits at the curb.",
    },
    {
      q: "How soon can you come to Palm Harbor?",
      a: "We're based in Holiday, just north on US-19, so we can often come the same day or the next. Call and we'll give you the earliest opening.",
    },
    {
      q: "Do you remove old hot tubs?",
      a: "Yes. Hot tubs are heavy and awkward, so send photos and let us know how we'd get to it. Have the power disconnected by an electrician before we arrive.",
    },
    {
      q: "Should I hire junk removal or rent a dumpster?",
      a: `Choose junk removal if you want us to do the lifting. Choose a dumpster if you'd rather load it over a few days and your HOA allows it. We'll quote either option for free.`,
    },
  ],
  ctaText: "Tell us what needs to go from your Palm Harbor home and get a free quote. We'll handle the lifting and the hauling.",
  verify: [
    "Drive time from the Holiday yard to Palm Harbor (copy avoids a number; says 'just up US-19')",
    "Palm Harbor junk loads generally go to Pinellas County's Solid Waste complex at 3095 114th Ave N, St. Petersburg (vs. being hauled back to Pasco)",
    "Old Palm Harbor is along the Pinellas Trail",
    "Ozona and Crystal Beach are on St. Joseph Sound",
    "Innisbrook resort is off US-19; Lansbrook is near Lake Tarpon",
    "Highland Lakes described as a planned community where downsizing cleanouts happen (it's a 55+ community; confirm wording is fine)",
    "Hot tub removal offered; customer has power disconnected by an electrician first",
    "HOA claims: many Palm Harbor subdivisions restrict curbside piles",
    "Hero image /palm-harbor.webp is an AI-style illustration, not a real photo of Palm Harbor; consider a real photo",
  ],
};

export default junkRemovalPalmHarbor;
