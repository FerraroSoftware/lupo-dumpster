import { getSize, siteConfig } from "@/lib/site-config";

const twentyYard = getSize("20");

const hoardingCleanup = {
  path: "/services/hoarding-cleanup",
  kind: "junk",
  serviceType: "Hoarding and estate cleanup",
  title: "Hoarding & Estate Cleanup in Pasco County, FL | Lupo",
  description:
    "Hoarding and estate cleanup in Pasco County, FL. A discreet, respectful local crew that works with your family at your pace. Free quote before we begin.",
  keywords: [
    "hoarding cleanup Pasco County",
    "estate cleanout Pasco County",
    "hoarder house cleanup near me",
    "estate cleanout services",
    "whole house cleanout",
    "discreet cleanout service",
  ],
  ctaLabel: "Request a Private Quote",
  quoteTitle: "Request a Private Cleanout Quote",
  quotePlaceholder: "e.g. 3-bedroom home, most rooms full. Family photos and paperwork need to be set aside.",
  hero: {
    eyebrow: "Hoarding & estate cleanup · Pasco County, FL",
    title: ["Bring Calm Back to the Home with ", "Hoarding Cleanup in Pasco County"],
    intro:
      "Lupo provides hoarding and estate cleanup across Pasco County, from New Port Richey to Zephyrhills. Our crew works quietly and respectfully, at a pace your family is comfortable with. We help set aside what matters, haul what goes, and give you a free, private quote before any work begins.",
    image: "/images/services/hoarding-cleanup/hoarding-cleanup-crew-sorting-pasco-county.webp",
    imageAlt: "Hoarding cleanup crew sorting boxes and bagged belongings in a crowded living room in Pasco County, FL",
  },
  stakes: {
    eyebrow: "You're not alone",
    title: ["When the Home Feels ", "Too Much to Face"],
    intro: "Whether it's a loved one's house after a loss or a home that got away from someone over the years, it's hard to know where to start.",
    items: [
      { icon: "HeartHandshake", title: "Heavy decisions", text: "Every room holds memories, paperwork, and things that might matter. It's exhausting to sort through alone." },
      { icon: "Lock", title: "Worry about privacy", text: "You don't want neighbors watching or strangers judging. You want people who show up, do the work, and keep it private." },
      { icon: "Clock", title: "A deadline you didn't choose", text: "A home sale, a lease ending, or a parent's move can put a date on something that already feels overwhelming." },
    ],
    closing: "You don't have to do this alone, and you don't have to explain.",
  },
  about: {
    eyebrow: "How we approach it",
    title: ["Respectful Help for ", "Hard Cleanouts"],
    paragraphs: [
      "Hoarding and estate cleanups aren't like other jobs. Before we move anything, we talk with you about what to look for, like photos, documents, jewelry, or keepsakes, and what should be saved for family. We work room by room and check with you whenever something is uncertain.",
      "We keep things discreet. Our crew is polite, doesn't comment on the home, and doesn't share details with anyone. When relatives live out of town, we can work with one point of contact and keep everyone updated by phone or text.",
      "Some homes need more than hauling. If there are biohazards, like bodily fluids, heavy mold, or significant animal waste, we'll recommend a specialized cleanup company for that part and clear out the rest once it's safe.",
    ],
    perfectFor: ["Estate cleanouts after a loss", "Hoarding situations", "Downsizing a parent's home", "Pre-sale property cleanouts", "Landlord cleanouts", "Families coordinating from afar"],
    image: "/images/services/hoarding-cleanup/estate-cleanout-before-after-room-florida.webp",
    imageAlt: "Bedroom halfway through an estate cleanout, with packed boxes and a cleared tile floor in a Florida home",
  },
  values: {
    title: ["Discreet, Patient, ", "and Local"],
    items: [
      { icon: "Lock", title: "Privacy first", text: "We don't discuss your home or your family with anyone, and we keep our work quiet and tidy." },
      { icon: "HeartHandshake", title: "At your pace", text: "One day or several visits. We follow your family's timeline, not ours." },
      { icon: "Users", title: "Family coordination", text: "One point of contact, clear updates, and support for relatives who can't be there in person." },
      { icon: "Package", title: "Keepsakes set aside", text: "Photos, papers, and anything personal or valuable-looking are set aside for you to review." },
    ],
  },
  proof: {
    title: ["Families Who ", "Trusted Us With Home"],
    intro: "Clearing out a loved one's home is personal. Here's what families in our area have shared.",
    allowDumpsterReviews: true,
    reviewNames: ["Owen R.", "Brian O.", "Joseph S."],
  },
  stepsTitle: ["A Calmer Cleanup in ", "3 Steps"],
  stepsIntro: "We go at your pace, with a free quote before anything moves.",
  steps: [
    { title: "Start with a private conversation", text: "Call, text, or use the form. Share as much or as little as you want, and send photos only if you're comfortable." },
    { title: "Make a plan together", text: "We'll agree on what to keep, what to look for, and a schedule, then give you a free quote." },
    { title: "We clear it carefully", text: "Our crew works room by room, sets aside keepsakes, and hauls the rest away quietly." },
  ],
  pricing: {
    dumpsterNote: false,
    title: ["A Free, Clear Quote for a ", "Difficult Job"],
    intro: "Every home is different. We'll walk through it with you, in person or by photos, and give you a free quote before we begin.",
    factors: [
      { title: "Size of the home", text: "The number of rooms involved and how full they are set the starting point." },
      { title: "How much sorting you want", text: "Searching for papers and keepsakes takes more time than a straight haul-out, so we plan for it together." },
      { title: "Access and timeline", text: "Stairs, narrow paths, and multi-day schedules affect crew time. We'll talk it through with you up front." },
    ],
  },
  items: {
    title: ["What a Cleanout ", "Can Include"],
    intro: "We can clear the full contents of a home. A few situations call for a specialist first.",
    accepted: [
      "Furniture, beds, and mattresses",
      "Clothing, linens, and household goods",
      "Papers, magazines, and boxes",
      "Appliances and electronics",
      "Garage, shed, and attic contents",
      "Yard debris around the property",
    ],
    notAccepted: [
      "Biohazards and bodily fluids (we'll recommend a specialist)",
      "Heavy mold or significant animal waste",
      "Hazardous chemicals and solvents",
      "Medical waste and sharps",
      "Propane tanks and batteries",
    ],
  },
  story: {
    eyebrow: "Hoarding cleanup in Pasco County, FL",
    title: "Help That Moves at Your Family's Pace",
    paragraphs: [
      "Many of the homes we help with belonged to someone who lived there for decades. A parent's house in Port Richey, a family home in Dade City, or a rental in Hudson that has to be ready by the end of the month. Sometimes it's an estate after a loss, and sometimes it's a hoarding situation that built up slowly over years. We provide hoarding and estate cleanup throughout Pasco County and in surrounding communities such as Spring Hill and Palm Harbor.",
      "We start by listening. You tell us what matters, what to look for, and how fast you want to go. Then you get a free quote, and our crew works through the home room by room, setting aside photos, papers, and keepsakes for the family and hauling the rest away. Usable items are donated whenever we can.",
      "We're a family business from Holiday, and we treat every home the way we'd want our own parents' home treated: with patience, privacy, and respect.",
    ],
  },
  nprText: "Handling a family home closer to the coast?",
  related: [
    { name: "Junk Removal", href: "/services/junk-removal", text: "Full-service hauling for any cleanout, big or small, quoted free before we start." },
    { name: "Furniture Removal", href: "/services/furniture-removal", text: "Couches, beds, and dressers carried out, with usable pieces donated when we can." },
    { name: twentyYard.name, href: twentyYard.href, text: "Prefer to work through the house yourself? Our largest dumpster fits a full property cleanout." },
  ],
  posts: [
    { title: "Estate Cleanout Services: A Step-by-Step Guide", href: "/blog/complete-guide-to-estate-cleanout-services" },
    { title: "Junk Removal: How It Works, Costs, and Tips", href: "/blog/ultimate-guide-to-junk-removal" },
    { title: "Haul Junk Away: Your Guide to Junk Hauling", href: "/blog/haul-junk-away-your-guide-to-decluttering" },
  ],
  faqTitle: ["Hoarding & Estate Cleanup ", "FAQs"],
  faqs: [
    {
      q: "How much does hoarding or estate cleanup cost?",
      a: `It depends on how many rooms are involved, how full they are, and how much sorting you want. We'll walk through it with you, in person or by photos, and give you a free, upfront quote before we begin. Call or text ${siteConfig.phone}, or reach out privately online.`,
    },
    {
      q: "Will you keep this private?",
      a: "Yes. We don't share details about your home or family with anyone, and our crew doesn't comment on what they see.",
    },
    {
      q: "Can you help us find important papers and keepsakes?",
      a: "Yes. Tell us what to watch for, like documents, photos, cash, or jewelry, and we'll set those aside for you to go through.",
    },
    {
      q: "Do you handle biohazard cleanup?",
      a: "No. If a home has biohazards like bodily fluids, heavy mold, or significant animal waste, we'll recommend a specialized cleanup company. Once that's handled, we can clear out the rest.",
    },
    {
      q: "Can we coordinate if our family lives out of town?",
      a: "Yes. We can work with one family contact, keep everyone updated by phone or text, and schedule around your travel or closing dates.",
    },
  ],
  ctaTitle: ["Ready to Take ", "the First Step?"],
  ctaText: "Reach out privately. We'll listen, make a plan with you, and give you a free quote before anything is moved.",
};

export default hoardingCleanup;
