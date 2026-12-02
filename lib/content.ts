export type SponsorLogo = {
  name: string;
  src: string;
  type: "square" | "compact" | "wide" | "xwide";
};

export type NavLinkItem = {
  label: string;
  href: string;
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: "About", href: "/#about" },
  { label: "Chapters", href: "/#editions" },
  { label: "SDGs", href: "/#theme" },
  { label: "Roadmap", href: "/#how-it-works" },
  { label: "Partners", href: "/partners" },
];

export type ValuePoint = {
  num: string;
  title: string;
  desc: string;
  accent: string;
};

export const VALUE_POINTS: ValuePoint[] = [
  {
    num: "01",
    title: "$1M Seed Track",
    desc: "Direct nomination to global Hult Prize acceleration and international venture mentorship.",
    accent: "Worldwide UN SDG Pitch",
  },
  {
    num: "02",
    title: "1-on-1 Mentorship",
    desc: "Hands-on guidance from seasoned founders, angel investors, and startup ecosystem advisors.",
    accent: "Founder-Led Bootcamps",
  },
  {
    num: "03",
    title: "Technopark Finale",
    desc: "Live physical pitch on stage at Travancore Hall, Technopark Trivandrum before an executive jury.",
    accent: "Kerala IT Innovation Hub",
  },
  {
    num: "04",
    title: "Pan-India Reach",
    desc: "Compete alongside ambitious collegiate innovators from campuses across Kerala and India.",
    accent: "All Disciplines Welcome",
  },
];

export type StatItem = {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  detail: string;
};

export const STATS: StatItem[] = [
  {
    value: 1,
    prefix: "$",
    suffix: "M",
    label: "Global Seed Track",
    detail: "Hult Prize Foundation",
  },
  {
    value: 10,
    suffix: "K+",
    label: "Collegiate Innovators",
    detail: "National Ecosystem Reach",
  },
  {
    value: 17,
    suffix: "",
    label: "UN SDG Tracks",
    detail: "Unlimited Impact Scope",
  },
  {
    value: 4,
    suffix: "",
    label: "Milestone Stages",
    detail: "Concept Note to Finale",
  },
];

export type SDGItem = {
  number: string;
  title: string;
  color: string;
  focus: string;
  iconKey:
    | "coins"
    | "wheat"
    | "heartPulse"
    | "graduationCap"
    | "scale"
    | "droplets"
    | "zap"
    | "briefcase"
    | "cpu"
    | "target"
    | "building"
    | "recycle"
    | "leaf"
    | "waves"
    | "trees"
    | "shieldCheck"
    | "handshake";
};

export const SDGS: SDGItem[] = [
  { number: "01", title: "No Poverty", color: "#e5243b", focus: "Financial inclusion & decentralized livelihoods", iconKey: "coins" },
  { number: "02", title: "Zero Hunger", color: "#dda63a", focus: "AgriTech innovation & cold chain security", iconKey: "wheat" },
  { number: "03", title: "Good Health", color: "#4c9f38", focus: "Affordable MedTech & digital diagnostics", iconKey: "heartPulse" },
  { number: "04", title: "Quality Education", color: "#c5192d", focus: "Vernacular EdTech & skill development", iconKey: "graduationCap" },
  { number: "05", title: "Gender Equality", color: "#ff3a21", focus: "Equal digital access & women-led ventures", iconKey: "scale" },
  { number: "06", title: "Clean Water", color: "#26bde2", focus: "Low-cost filtration & water conservation", iconKey: "droplets" },
  { number: "07", title: "Clean Energy", color: "#fcc30b", focus: "Decentralized solar & energy storage", iconKey: "zap" },
  { number: "08", title: "Decent Work", color: "#a21942", focus: "Gig economy safety & green jobs", iconKey: "briefcase" },
  { number: "09", title: "Industry & Innovation", color: "#fd6925", focus: "Smart manufacturing & sustainable IoT", iconKey: "cpu" },
  { number: "10", title: "Reduced Inequalities", color: "#dd1367", focus: "Assistive tech & economic inclusion", iconKey: "target" },
  { number: "11", title: "Sustainable Cities", color: "#fd9d24", focus: "Clean urban mobility & smart waste", iconKey: "building" },
  { number: "12", title: "Responsible Consumption", color: "#bf8b2e", focus: "Circular models & plastic alternatives", iconKey: "recycle" },
  { number: "13", title: "Climate Action", color: "#3f7e44", focus: "Carbon reduction & eco-restoration", iconKey: "leaf" },
  { number: "14", title: "Life Below Water", color: "#0a97d9", focus: "Ocean plastic cleanup & marine tech", iconKey: "waves" },
  { number: "15", title: "Life on Land", color: "#56c02b", focus: "Reforestation automation & biodiversity", iconKey: "trees" },
  { number: "16", title: "Strong Institutions", color: "#00689d", focus: "Civic transparency & governance tools", iconKey: "shieldCheck" },
  { number: "17", title: "Partnerships", color: "#19486a", focus: "Cross-sector impact coalitions", iconKey: "handshake" },
];

export type RoadmapStep = {
  number: number;
  phase: string;
  title: string;
  description: string;
  meta: string;
};

export const STEPS: RoadmapStep[] = [
  {
    number: 1,
    phase: "PHASE 01",
    title: "Concept Note Submission",
    description:
      "Submit an executive summary defining your SDG problem, target market, and proposed solution. Top 40 teams advance.",
    meta: "Top 40 Advance",
  },
  {
    number: 2,
    phase: "PHASE 02",
    title: "Virtual Semifinals",
    description:
      "Online pitch presentation and live Q&A before an expert evaluation jury. Top 16 startups qualify for the finals.",
    meta: "Top 16 Qualify",
  },
  {
    number: 3,
    phase: "PHASE 03",
    title: "Founders Bootcamp",
    description:
      "Intensive venture acceleration covering Business Model Canvas, unit economics, customer validation, and pitch coaching.",
    meta: "1-on-1 Mentorship",
  },
  {
    number: 4,
    phase: "PHASE 04",
    title: "Grand Finale at Technopark",
    description:
      "Live physical pitching at Travancore Hall, Technopark Trivandrum to executive judges, angel investors, and ecosystem leaders.",
    meta: "Live Stage Finale",
  },
];

export const PARTNERS_26: SponsorLogo[] = [
  { name: "Kerala Startup Mission (KSUM)", src: "/partners/yatra26/ksum2.png", type: "wide" },
  { name: "Udhyam Learning Foundation", src: "/partners/yatra26/udhayam2.png", type: "wide" },
  { name: "MakeMyPass", src: "/partners/yatra26/makemypass.png", type: "square" },
  { name: "IIITMK", src: "/partners/yatra26/iiitmk.png", type: "wide" },
  { name: "KUBIIC", src: "/partners/yatra26/kubiic2.png", type: "wide" },
  { name: "µLearn — A GTech Initiative", src: "/partners/yatra26/mlern.png", type: "xwide" },
  { name: "Global Shapers Community", src: "/partners/yatra26/global2.png", type: "wide" },
  { name: "Unstop", src: "/partners/yatra26/unstop2.png", type: "wide" },
  { name: "Evara Microgreens", src: "/partners/yatra26/evara.png", type: "square" },
  { name: "Luv Cutlet", src: "/partners/yatra26/luvcutlet.png", type: "square" },
  { name: "Unstop Igniters Club", src: "/partners/yatra26/igniters.png", type: "compact" },
  { name: "Idea Tribe", src: "/partners/yatra26/ideatribe.png", type: "square" },
  { name: "Legacy IEDC UCEK", src: "/partners/yatra26/legacy2.png", type: "wide" },
  { name: "IEDC UCEK", src: "/partners/yatra26/iedc2.png", type: "xwide" },
  { name: "Helmet World", src: "/partners/yatra26/hw.png", type: "square" },
];

export const PARTNERS_25_ONLY: SponsorLogo[] = [
  { name: "Unibic", src: "/partners/yatra25/unibic.png", type: "wide" },
  { name: "Milma", src: "/partners/yatra25/milma.png", type: "wide" },
  { name: "Camino Infotech", src: "/partners/yatra25/camino.png", type: "wide" },
  { name: "UXShots", src: "/partners/yatra25/uxshots.png", type: "wide" },
  { name: "Kaumaram Mithra", src: "/partners/yatra25/mithra.png", type: "compact" },
  { name: "Fulva", src: "/partners/yatra25/fulva.png", type: "compact" },
  { name: "Varsya", src: "/partners/yatra25/varsya.png", type: "compact" },
  { name: "Aim Britz", src: "/partners/yatra25/aim.png", type: "wide" },
  { name: "ID Tech Systems", src: "/partners/yatra25/dtech.png", type: "wide" },
];

export const ALL_PARTNERS: SponsorLogo[] = [...PARTNERS_26, ...PARTNERS_25_ONLY];

export const PARTNERS_25_GROUPS = [
  {
    title: "Ecosystem Partners",
    items: [
      { name: "Kerala Startup Mission (KSUM)", src: "/partners/yatra25/ksum.png", isCompact: false },
      { name: "IEDC UCEK", src: "/partners/yatra25/iedc.png", isCompact: false },
    ],
  },
  {
    title: "Powered By",
    items: [
      { name: "µLearn — A GTech Initiative", src: "/partners/yatra25/mulearn.png", isCompact: false },
      { name: "Legacy IEDC UCEK", src: "/partners/yatra25/legacy.png", isCompact: false },
      { name: "Camino Infotech", src: "/partners/yatra25/camino.png", isCompact: false },
    ],
  },
  {
    title: "Community Partners",
    items: [
      { name: "Unstop", src: "/partners/yatra25/unstop.png", isCompact: false },
      { name: "UXShots", src: "/partners/yatra25/uxshots.png", isCompact: false },
      { name: "Kaumaram Mithra", src: "/partners/yatra25/mithra.png", isCompact: true },
    ],
  },
  {
    title: "Sponsors",
    items: [
      { name: "Unibic", src: "/partners/yatra25/unibic.png", isCompact: false },
      { name: "Helmet World", src: "/partners/yatra25/helmetworld.png", isCompact: true },
      { name: "Fulva", src: "/partners/yatra25/fulva.png", isCompact: true },
      { name: "Milma", src: "/partners/yatra25/milma.png", isCompact: false },
      { name: "Varsya", src: "/partners/yatra25/varsya.png", isCompact: true },
      { name: "Aim Britz", src: "/partners/yatra25/aim.png", isCompact: false },
      { name: "D-Tech Systems", src: "/partners/yatra25/dtech.png", isCompact: false },
    ],
  },
];

export type BenefitCategory = {
  number: string;
  title: string;
  tag: string;
  description: string;
  points: string[];
};

export const BENEFIT_CATEGORIES: BenefitCategory[] = [
  {
    number: "01",
    title: "Digital Reach and Promotion",
    tag: "Digital & Social",
    description:
      "We maximise your brand’s reach through our digital platforms. Sponsors will be featured across our website, Instagram, LinkedIn, and WhatsApp communities through dedicated sponsor posts, reels, stories, and collaborative posts. Your brand will also be included in event countdown campaigns, speaker and judge announcements, and live updates during the event, so that it stays visible to our audience before, during, and after Yathra ‘27.",
    points: [
      "Featured across our official website, Instagram, LinkedIn, and WhatsApp community channels.",
      "Dedicated sponsor spotlight posts, reels, stories, and collaborative announcements.",
      "Active inclusion in countdown campaigns, speaker & judge reveals, and live summit updates.",
    ],
  },
  {
    number: "02",
    title: "Email Campaigns",
    tag: "Direct Marketing",
    description:
      "Sponsors will be highlighted in our email campaigns sent to students, institutions, and partner communities. These include event announcement mailers, registration reminders, and post-event thank-you emails, each carrying sponsor branding and a link to your website or offer.",
    points: [
      "Direct email dispatches sent to thousands of students, university campuses, and partner communities.",
      "Prominent sponsor logo placement across event mailers, registration pushes, and post-event communications.",
      "Direct call-to-action link embedded in all mailers driving targeted traffic to your website or promotional offer.",
    ],
  },
  {
    number: "03",
    title: "On-Stage Branding",
    tag: "Venue & Stage",
    description:
      "Your brand will have a strong presence at the main venue. This includes logo placement on the stage backdrop, podium, and LED screens, along with verbal acknowledgement by the hosts during the opening, key sessions, and closing ceremony. Sponsors may also be invited to present awards, deliver a short address, or showcase a brand video between sessions.",
    points: [
      "Prominent logo visibility across the primary stage backdrop, presentation podium, and high-resolution LED screens.",
      "Verbal acknowledgements by event hosts during the opening ceremony, keynote sessions, and valedictory finale.",
      "Opportunities to present venture awards, deliver a stage address, or stream brand promo reels between pitching tracks.",
    ],
  },
  {
    number: "04",
    title: "Brand Visibility",
    tag: "Event Collateral",
    description:
      "Sponsors will be featured prominently across all event materials, including posters, banners, standees, certificates, ID cards, and lanyards. Recognition such as “Presented by” or “Powered by” will be given according to the sponsorship tier.",
    points: [
      "Comprehensive branding on physical promotional posters, venue banners, and entrance standees.",
      "Official sponsor marks on all delegate certificates, badge credentials, and attendee lanyards.",
      "Tier-specific titular association such as “Presented by” or “Powered by” based on sponsorship commitment.",
    ],
  },
  {
    number: "05",
    title: "On-Ground Presence",
    tag: "Experiential & Booths",
    description:
      "Partners may set up a branded stall or booth at the venue, place banners and standees in high-footfall areas, and include flyers or branded merchandise in participant kits.",
    points: [
      "Dedicated branded stall or demonstration booth setup directly at the Technopark summit venue.",
      "Strategic placement of banners and standees in high-traffic registration, networking, and foyer corridors.",
      "Distribution of brochures, recruitment flyers, or custom branded swag directly inside participant delegate kits.",
    ],
  },
  {
    number: "06",
    title: "Media and Content Coverage",
    tag: "PR & Post-Event Impact",
    description:
      "Every sponsor will be acknowledged in our official event coverage, including the aftermovie, photo and video highlights, and a post-event impact report detailing reach, participation, and engagement.",
    points: [
      "Brand feature and sponsor credits in the official cinematic Yathra ‘27 aftermovie.",
      "Tagged visibility across post-event highlight reels, photo albums, and press coverage.",
      "Comprehensive post-event impact report with auditable data on total impressions, attendance, and student engagement.",
    ],
  },
];

export type EditionKey = "25" | "26";

export type EditionMoment = {
  src: string;
  tag: string;
  title: string;
  desc: string;
  location: string;
};

export type EditionWinner = {
  place: string;
  rank: string;
  image: string;
  desc: string;
};

export type EditionReview = {
  quote: string;
  author: string;
  role: string;
};

export type EditionData = {
  key: EditionKey;
  name: string;
  shortYear: string;
  year: string;
  subtitle: string;
  venue: string;
  summary: string;
  coverImage: string;
  moments: EditionMoment[];
  winners: EditionWinner[];
  gallery: EditionMoment[];
  reviews: EditionReview[];
  groupedPartners?: typeof PARTNERS_25_GROUPS;
  flatPartners?: SponsorLogo[];
};

export const EDITIONS: Record<EditionKey, EditionData> = {
  "26": {
    key: "26",
    name: "Yathra ’26",
    shortYear: "’26",
    year: "2026",
    subtitle: "The flagship chapter uniting nationwide collegiate ventures pitching for the $1M Hult Prize track.",
    venue: "Travancore Hall, Technopark, Trivandrum",
    summary:
      "Relive the venture pitches, stage moments, and celebrations at Travancore Hall, Technopark.",
    coverImage: "/yathra/yatra26winners/winner.jpg",
    moments: [
      {
        src: "/yathra/yatra26winners/winner.jpg",
        tag: "Grand Champion",
        title: "Grand Champions Award Handover",
        desc: "The winning collegiate venture awarded 1st place at Travancore Hall, Technopark.",
        location: "Travancore Hall, Technopark",
      },
      {
        src: "/yathra/yatra26part/event1.jpg",
        tag: "Stage Pitch",
        title: "Live Pitching Session",
        desc: "Student founders pitching scalable UN SDG business models before the executive jury.",
        location: "Main Auditorium",
      },
      {
        src: "/yathra/yatra26winners/runnerup.JPG",
        tag: "Laureates",
        title: "1st Runner-Up Honors",
        desc: "Celebration of runner-up innovators delivering sustainable technology solutions.",
        location: "Valedictory Podium",
      },
      {
        src: "/yathra/yatra26part/event2.jpg",
        tag: "Jury Evaluation",
        title: "Executive Jury Deliberation",
        desc: "Venture capitalists and technology executives grilling pitches on market viability.",
        location: "Jury Bench",
      },
      {
        src: "/yathra/yatra26part/2S0A2117.JPG",
        tag: "Assembly",
        title: "Travancore Hall Assembly",
        desc: "Student delegations and faculty coordinators gathered at Technopark, Trivandrum.",
        location: "Technopark Hall",
      },
      {
        src: "/yathra/yatra26part/event3.jpg",
        tag: "Evaluation",
        title: "Evaluation & Score Tallying",
        desc: "Jury panel deliberating nominations for the global Hult Prize accelerator track.",
        location: "Audience Pavilion",
      },
    ],
    winners: [
      {
        place: "Grand Champion · 1st Place",
        rank: "01",
        image: "/yathra/yatra26winners/winner.jpg",
        desc: "Awarded 1st place for extraordinary execution, viable unit economics, and scalable social impact aligned with the UN Sustainable Development Goals. Nominated to represent the campus in the global Hult Prize acceleration pipeline.",
      },
      {
        place: "1st Runner-Up · 2nd Place",
        rank: "02",
        image: "/yathra/yatra26winners/runnerup.JPG",
        desc: "Recognized for high-impact innovation, outstanding product prototype, and strong market feasibility demonstrated during the live pitching rounds.",
      },
    ],
    gallery: [
      {
        src: "/yathra/yatra26winners/winner.jpg",
        tag: "Grand Champion",
        title: "The Victory Handover",
        desc: "The winning collegiate startup awarded top honors on stage at Travancore Hall, Technopark.",
        location: "Travancore Hall, Technopark",
      },
      {
        src: "/yathra/yatra26part/event1.jpg",
        tag: "Stage Pitch",
        title: "Live Pitching Session",
        desc: "Student founders pitching scalable UN SDG business models before the executive jury.",
        location: "Main Auditorium",
      },
      {
        src: "/yathra/yatra26winners/runnerup.JPG",
        tag: "Laureates",
        title: "1st Runner-Up Honors",
        desc: "Celebration of runner-up innovators delivering sustainable technology solutions.",
        location: "Valedictory Podium",
      },
      {
        src: "/yathra/yatra26part/event2.jpg",
        tag: "Jury Evaluation",
        title: "Executive Jury Deliberation",
        desc: "Venture capitalists and technology executives assessing business models and scalability.",
        location: "Jury Bench",
      },
      {
        src: "/yathra/yatra26part/event3.jpg",
        tag: "Ecosystem",
        title: "Audience & Delegations Exchange",
        desc: "Student delegations and faculty coordinators exchanging insights during keynotes.",
        location: "Audience Pavilion",
      },
    ],
    reviews: [
      {
        quote:
          "The caliber of social impact ideas at Yathra ’26 was truly international. The founders demonstrated extraordinary poise, real unit economics, and deep alignment with the UN SDGs.",
        author: "Executive Jury Member",
        role: "Venture Partner & Angel Investor",
      },
      {
        quote:
          "Pitching live on the Travancore Hall stage at Technopark completely transformed our venture trajectory. The critical feedback and network we gained at Yathra opened doors to genuine seed incubation.",
        author: "Grand Champion Founder",
        role: "Yathra ’26 Winning Team",
      },
      {
        quote:
          "An electrifying summit that bridges collegiate engineering talent with the global startup ecosystem. UCEK has set a high standard for youth social enterprise.",
        author: "Ecosystem Mentor",
        role: "Kerala Startup Mission Enabler",
      },
    ],
    flatPartners: PARTNERS_26,
  },
  "25": {
    key: "25",
    name: "Yathra ’25",
    shortYear: "’25",
    year: "2025",
    subtitle: "The landmark inaugural edition establishing UCEK’s collegiate changemaker platform.",
    venue: "Travancore Hall, Technopark, Trivandrum",
    summary:
      "The pioneering teams and unforgettable milestones that launched the Hult Prize movement at UCEK.",
    coverImage: "/yathra/yatra25winners/winner.JPG",
    moments: [
      {
        src: "/yathra/yatra25winners/winner.JPG",
        tag: "Inaugural Champion",
        title: "Historic Inaugural Champion",
        desc: "The first-ever champions crowned on stage at Travancore Hall, Technopark.",
        location: "Travancore Hall, Technopark",
      },
      {
        src: "/yathra/yatra25part/event1.jpg",
        tag: "Live Pitching",
        title: "Live Pitching & Keynote",
        desc: "Student founders pitching sustainable business models before the executive jury.",
        location: "Main Auditorium",
      },
      {
        src: "/yathra/yatra25winners/runnerup1.jpg",
        tag: "Laureates",
        title: "1st Runner-Up Honors",
        desc: "Recognized for high-impact innovation and prototype excellence during the finals.",
        location: "Valedictory Podium",
      },
      {
        src: "/yathra/yatra25part/event4.jpg",
        tag: "Valedictory",
        title: "Valedictory & Felicitations",
        desc: "Dignitaries, faculty, and student delegations celebrating the inaugural milestone.",
        location: "Main Stage",
      },
      {
        src: "/yathra/yatra25part/P1320368.JPG",
        tag: "Networking",
        title: "Technopark Networking Sprint",
        desc: "Collegiate teams interacting with startup advisors and ecosystem mentors.",
        location: "Delegate Pavilion",
      },
      {
        src: "/yathra/yatra25winners/finalists.jpg",
        tag: "Cohort",
        title: "Top Finalist Cohort",
        desc: "The complete cohort of collegiate finalist ventures united on stage.",
        location: "Technopark Stage",
      },
    ],
    winners: [
      {
        place: "Grand Champion · 1st Place",
        rank: "01",
        image: "/yathra/yatra25winners/winner.JPG",
        desc: "Awarded 1st place for extraordinary execution, viable unit economics, and scalable social impact addressing critical UN Sustainable Development Goals. Nominated as the campus representative for the global Hult Prize track.",
      },
      {
        place: "1st Runner-Up · 2nd Place",
        rank: "02",
        image: "/yathra/yatra25winners/runnerup1.jpg",
        desc: "Recognized for high-impact technological innovation, prototype maturity, and outstanding social business model feasibility during the grand finale evaluation.",
      },
      {
        place: "2nd Runner-Up · 3rd Place",
        rank: "03",
        image: "/yathra/yatra25winners/runnerup2.jpg",
        desc: "Commended for innovative grassroots problem solving and impactful market validation demonstrated during the live pitching rounds.",
      },
      {
        place: "Finalist Cohort · Honors",
        rank: "04",
        image: "/yathra/yatra25winners/finalists.jpg",
        desc: "The elite shortlisted collegiate ventures representing top engineering and business campuses across Kerala, pitching live at Technopark.",
      },
    ],
    gallery: [
      {
        src: "/yathra/yatra25winners/winner.JPG",
        tag: "Inaugural Champion",
        title: "Historic Champion Crowned",
        desc: "The winning student startup team receiving the inaugural trophy and global Hult qualifier ticket.",
        location: "Travancore Hall, Technopark",
      },
      {
        src: "/yathra/yatra25part/event1.jpg",
        tag: "Live Pitching",
        title: "Stage Pitch Showcase",
        desc: "Founders presenting scalable social impact solutions live before the executive jury panel.",
        location: "Main Auditorium",
      },
      {
        src: "/yathra/yatra25winners/runnerup1.jpg",
        tag: "Laureates",
        title: "1st Runner-Up Honors",
        desc: "Recognition of outstanding technological prototyping and social business model excellence.",
        location: "Valedictory Podium",
      },
      {
        src: "/yathra/yatra25part/event4.jpg",
        tag: "Valedictory",
        title: "Ceremony & Felicitations",
        desc: "Dignitaries, faculty enablers, and student delegations celebrating the inaugural milestone.",
        location: "Main Stage",
      },
      {
        src: "/yathra/yatra25winners/finalists.jpg",
        tag: "Cohort",
        title: "Top Finalist Cohort",
        desc: "The complete cohort of collegiate finalist ventures united on stage after the grand finale.",
        location: "Technopark Stage",
      },
      {
        src: "/yathra/yatra25part/P1320368.JPG",
        tag: "Ecosystem",
        title: "Networking & Recognition",
        desc: "Collegiate teams interacting with industry advisors, startup mentors, and investors.",
        location: "Delegate Pavilion",
      },
    ],
    reviews: [
      {
        quote:
          "Witnessing the inception of Yathra was truly inspiring. The raw passion and social consciousness displayed by the student ventures set an extraordinary benchmark for campus entrepreneurship.",
        author: "Inaugural Grand Finale Jury",
        role: "Startup Mentor & Technology Executive",
      },
      {
        quote:
          "Yathra ’25 was the catalyst our team needed. Presenting our business model to seasoned venture evaluators gave us the confidence to turn a college project into an actual startup.",
        author: "Inaugural Champion Founder",
        role: "Yathra ’25 Winner",
      },
      {
        quote:
          "A landmark milestone for University College of Engineering Kariavattom. Yathra proved that student innovators can tackle global UN SDG challenges with commercially viable solutions.",
        author: "Faculty & Innovation Coordinator",
        role: "IEDC UCEK Leadership",
      },
    ],
    groupedPartners: PARTNERS_25_GROUPS,
  },
};

export const HERO_PHOTOS = [
  { src: "/yathra/yatra26winners/winner.jpg", title: "Grand Champion ’26", tag: "Yathra ’26" },
  { src: "/yathra/yatra26part/event1.jpg", title: "Live Pitching Stage", tag: "Technopark" },
  { src: "/yathra/yatra26winners/runnerup.JPG", title: "1st Runner-Up ’26", tag: "Finalists" },
  { src: "/yathra/yatra25winners/winner.JPG", title: "Inaugural Champion", tag: "Yathra ’25" },
  { src: "/yathra/yatra26part/event2.jpg", title: "Executive Jury Q&A", tag: "Evaluation" },
  { src: "/yathra/yatra25part/event4.jpg", title: "Valedictory Honors", tag: "Milestones" },
];
