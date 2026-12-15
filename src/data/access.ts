/**
 * THE ACCESS DRIVE. Everything the /the-restoration/access/ page shows
 * lives in this one file, so keeping the page current means editing data
 * here and nothing else.
 *
 * Sources, all in the board's Dropbox under NON-PROFIT/Construction/
 * Driveway Access:
 *   - Cornerstone plan set 26.246CDS, Round 3, November 24, 2026
 *   - "5 - CURRENT Temporary Access Now, Curb Cut at Completion",
 *     December 1, 2026 (the plan the board is working from)
 *   - Sumner County Driveway Connection Permit, revised 2/26/24
 *   - County guidance on end treatments, December 4, 2026
 *
 * The page is unlinked and noindex, like Visit. Nothing points to it until
 * someone adds a link, so it can be reviewed at its URL first.
 *
 * To update a step or a rule, change its `status` (and its `note` if the
 * reason changed). Change `updated` at the same time.
 */

export const updated = "December 14, 2026";

/**
 * COSTS ARE PUBLIC ONLY IF THIS IS TRUE. These are the board's planning
 * figures, not bids. Contractors will read a public page too, so decide
 * before the page is linked whether the ranges should stay on it. False
 * removes section 04 entirely and nothing else changes.
 */
export const showCosts = true;

/* ------------------------------------------------------------------ */
/* THE MAP                                                              */
/* ------------------------------------------------------------------ */

export type Phase = "now" | "later" | "existing";

/**
 * One entry per thing drawn on the site map. `id` ties the drawing, the key
 * and the steps together, so an id here must match a `data-part` in the SVG
 * on the page.
 */
export const parts = [
  {
    id: "easement",
    phase: "existing",
    name: "The 50 foot access easement",
    when: "Recorded with the deed, August 27, 2026",
    body: "A permanent easement fifty feet wide, running from Wolfpack Way to the house parcel. The drive is built inside it, and it stays clear of the protected stream mitigation ground on either side.",
  },
  {
    id: "ditch",
    phase: "existing",
    name: "The roadside ditch",
    when: "There now",
    body: "A ditch runs along Wolfpack Way between the road and the field. Little water runs in it, but it still has to be crossed, and that is the whole reason for the culvert.",
  },
  {
    id: "protect",
    phase: "now",
    name: "Curb and sidewalk protection",
    when: "Now, before the first truck",
    body: "Timbers at the curb face and a double layer of plywood, or rented steel plates, over the sidewalk. The curb is not cut yet. Water still has to run along the gutter, and the curb and sidewalk are photographed before any truck crosses them.",
  },
  {
    id: "culvert",
    phase: "now",
    name: "The culvert",
    when: "Now",
    body: "A pipe about 32 feet long laid in the ditch, bedded in stone and buried deep enough to carry loaded dump trucks. County guidance is 15 to 18 inches, and the engineer has to confirm the size before the County will issue the permit. The plan shows plastic pipe, but the County's rules name reinforced concrete, so the material is still to be settled.",
  },
  {
    id: "riprap",
    phase: "now",
    name: "Riprap at both ends of the pipe",
    when: "Now",
    body: "Loose stone armor at the inlet and the outlet in place of poured concrete headwalls. The County confirmed on December 4, 2026 that pipes on private property do not need concrete end treatments.",
  },
  {
    id: "ramp",
    phase: "now",
    name: "The stone ramp and construction entrance",
    when: "Now",
    body: "Compacted stone over the pipe, starting behind the sidewalk and running about 60 to 75 feet into the field, 12 feet wide: filter fabric, 6 to 8 inches of large stone and crusher run on top. It is also the stabilized construction entrance the erosion rules require, and it stays as part of the finished drive.",
  },
  {
    id: "silt",
    phase: "now",
    name: "Silt fence",
    when: "Now",
    body: "A short run of silt fence on the downhill side of the entrance, set in the field, to keep soil out of the ditch while the ground is bare.",
  },
  {
    id: "apron",
    phase: "later",
    name: "Curb cut, lowered curb and concrete apron",
    when: "At completion, once the certificate of occupancy is issued",
    body: "The permanent connection to Wolfpack Way, poured to the County's detail. It waits so that months of heavy trucks do not break new concrete, and it can be bid on its own to a small concrete contractor.",
  },
  {
    id: "drive",
    phase: "later",
    name: "Gravel on the old driveway",
    when: "At completion",
    body: "Fresh crusher run on the line of the original driveway, 10 to 12 feet wide, from the stone ramp to the house. Anything laid here before the heavy work would be torn up by it.",
  },
  {
    id: "passing",
    phase: "later",
    name: "One passing spot, if needed",
    when: "At completion",
    body: "About 40 to 50 feet of the drive widened to 18 to 20 feet, at a point where two drivers can see each other coming.",
  },
  {
    id: "house",
    phase: "existing",
    name: "The Latimer House",
    when: "Built in the 1790's",
    body: "The house stands on its own parcel of 0.805 acres at 300 Wolfpack Way. Everything on this page exists to get trucks to it now and visitors to it later.",
  },
] as const;

export type PartId = (typeof parts)[number]["id"];

/* ------------------------------------------------------------------ */
/* THE SEQUENCE                                                         */
/* ------------------------------------------------------------------ */

export type StepStatus = "done" | "underway" | "next" | "later";

export const steps: {
  title: string;
  status: StepStatus;
  when: string;
  note: string;
  /** Parts lit up on the map at this step. */
  parts?: PartId[];
  /** Parts that exist on the ground from this step on. */
  builds?: PartId[];
}[] = [
  {
    title: "Record the deed and the access easement",
    status: "done",
    when: "August 27, 2026",
    note: "The house, its parcel and a 50 foot easement from Wolfpack Way passed to the Friends of the Latimer House.",
    parts: ["easement", "house"],
    builds: ["easement", "house"],
  },
  {
    title: "Survey the property and its existing conditions",
    status: "done",
    when: "November 5, 2026",
    note: "Cornerstone Development Services surveyed the parcel and staked its four corners.",
    parts: ["house"],
  },
  {
    title: "Settle the plan: temporary access now, curb cut at completion",
    status: "underway",
    when: "December 2026",
    note: "Three rounds of drawings so far. The board has asked the engineer for a fourth showing only the entrance now and the permanent work at the end.",
    parts: ["protect", "culvert", "ramp", "apron"],
  },
  {
    title: "Get the County's guidance in writing",
    status: "underway",
    when: "December 2026",
    note: "Confirmed December 4: no concrete end treatments on private property. Still to confirm: the curb left uncut until completion, and whether the temporary access needs a permit of its own.",
    parts: ["riprap", "protect"],
  },
  {
    title: "Have the engineer size the culvert",
    status: "next",
    when: "With the fourth drawing",
    note: "County guidance is 15 to 18 inches. Earlier calculations called for 24. The County's rules require an engineer to settle the size, and name concrete pipe, so the material needs settling too.",
    parts: ["culvert"],
  },
  {
    title: "Apply for the permits",
    status: "next",
    when: "Once the drawing is final",
    note: "Zoning compliance and a floodplain check with Planning and Engineering, a land disturbance permit if one is required, the driveway connection permit from the Highway Department, and a right of way permit if the curb protection needs one.",
    parts: ["culvert", "apron"],
  },
  {
    title: "Buy the pipe and stone tax free",
    status: "next",
    when: "Exemption certificate effective December 9, 2026",
    note: "The Friends buy materials directly, so contractors bid labor and equipment only.",
    parts: ["culvert", "ramp"],
  },
  {
    title: "Call 811 and build the temporary access",
    status: "later",
    when: "After the permit is issued",
    note: "Utility locates through Tennessee 811, at least 3 working days before digging. Then the curb protection, pipe, riprap, stone ramp and silt fence, and a County inspection of the culvert.",
    parts: ["protect", "culvert", "riprap", "ramp", "silt"],
    builds: ["protect", "culvert", "riprap", "ramp", "silt"],
  },
  {
    title: "Restore the house",
    status: "later",
    when: "Through 2027",
    note: "Dump trucks, dumpsters and equipment come and go over the temporary entrance.",
    parts: ["ramp", "house"],
  },
  {
    title: "Finish the connection",
    status: "later",
    when: "At the certificate of occupancy",
    note: "The curb cut, lowered curb and concrete apron, then fresh gravel on the old driveway and a passing spot if it is needed.",
    parts: ["apron", "drive", "passing"],
    builds: ["apron", "drive", "passing"],
  },
];

/* ------------------------------------------------------------------ */
/* THE RULES                                                            */
/* ------------------------------------------------------------------ */

export type RuleStatus = "meets" | "planned" | "confirm" | "ask";
export type Authority = "highway" | "planning" | "zoning" | "state" | "ours";

/** Who sets each rule. The page groups and filters by these. */
export const authorities: Record<Authority, string> = {
  highway: "County Highway Department",
  planning: "County Planning and Engineering",
  zoning: "Zoning and Subdivision Regulations",
  state: "State of Tennessee",
  ours: "Deed and engineer's plans",
};

/** When the rules below were last read against their sources. */
export const rulesChecked = "December 14, 2026";

/**
 * The plan checked against every rule we could find that touches a
 * driveway, a culvert or the entrance: Sumner County's Highway Department,
 * Planning and Engineering (stormwater, floodplain, land disturbance), the
 * Zoning Resolution and Subdivision Regulations of the Regional Planning
 * Commission, and state law. "ask" means the plan and the rule disagree, or
 * the rule may not fit, and the County has to say which way it goes.
 *
 * The County adopted a new stormwater resolution, 2609-14, in September
 * 2026. The County's website still posts the 2021 text, which is what the
 * stormwater rules below were read from. Ask for the current text.
 */
const SITE = "https://sumnercountytn.gov/wp-content/uploads";
const SRC = {
  driveway: `${SITE}/2024/10/DRIVEWAY-CONNECTION-PERMIT-updated-1.pdf`,
  roads: "https://sumnercountytn.gov/departments/roads/",
  row: `${SITE}/2026/04/Permit-for-Right-of-Way_.pdf`,
  zoning: `${SITE}/2026/02/Sumner-County-Zoning-Resolution-FINAL-Effective-12-8-25.pdf`,
  subdivision: `${SITE}/2026/05/Sumner-County-Subdivision-Regulations-2026-ADOPTED-4-21-26.pdf`,
  stormwater: `${SITE}/2021/06/Sumner-County-Stormwater-Resolution.pdf`,
  ldpChecklist: `${SITE}/2023/01/2020-Land-Disturbance-Checklist.pdf`,
  fees: `${SITE}/2026/09/Development-Plan-Application-WITH-FEE-SCHEDULE-EFFECTIVE-9-21-2026.pdf`,
  flood: `${SITE}/2026/04/Flood_Damage_Prevention_Provisions_.pdf`,
  exit: "https://www.tn.gov/content/dam/tn/environment/water/stormwater/epsc-handbook/wr_permit_stormwater-epsc-handbook-3.3.4-construction-exit.pdf",
  arap: "https://www.law.cornell.edu/regulations/tennessee/Tenn-Comp-R-Regs-0400-40-07-.03",
  tn811: "https://tn.gov/tpuc/divisions/uudp-underground-utility-damage-prevention/uudp-underground-utility-damage-prevention-faqs.html",
  license: "https://www.tn.gov/commerce/regboards/contractor.html",
  mutcd: "https://mutcd.fhwa.dot.gov/htm/2009/part6/part6d.htm",
};

export const rules: {
  rule: string;
  plan: string;
  status: RuleStatus;
  authority: Authority;
  source: string;
  url?: string;
}[] = [
  /* ---- Highway Department ---- */
  {
    rule: "Driveway culverts are at least 15 inch reinforced concrete pipe.",
    plan: "The plan calls for 15 to 18 inch plastic (HDPE) pipe. The Zoning Resolution names concrete for every driveway culvert, and so does the permit form for platted lots; the parcel sits in the platted Liberty Creek Campus subdivision. Ask whether plastic is acceptable before buying pipe.",
    status: "ask",
    authority: "highway",
    source: "Zoning Resolution 1102.E.3.c; Driveway Connection Permit, item 4",
    url: SRC.zoning,
  },
  {
    rule: "A driveway culvert is at least 15 inches across and 20 to 30 feet long.",
    plan: "15 to 18 inches meets the size. About 32 feet is longer than the form allows. Ask whether the limit applies to a pipe outside the right of way, or shorten it.",
    status: "ask",
    authority: "highway",
    source: "Driveway Connection Permit, item 10",
    url: SRC.driveway,
  },
  {
    rule: "A culvert outside the public right of way that serves a public road is sized by a professional civil engineer, at the owner's expense.",
    plan: "Cornerstone to confirm the size on the fourth drawing and send the engineer's letter with the application.",
    status: "confirm",
    authority: "highway",
    source: "Driveway Connection Permit, items 3 and 5",
    url: SRC.driveway,
  },
  {
    rule: "A driveway connection permit costs $150 for a new pipe, covers sizing and inspection, and is good for 12 months. It is applied for in person at 1051 Old Highway 109 North, Gallatin, Monday to Thursday, paid by cash, check or money order.",
    plan: "Apply once the drawing is final. The curb cut waits for completion, likely more than a year later, so plan on a renewal or ask whether two permits are better.",
    status: "ask",
    authority: "highway",
    source: "Driveway Connection Permit; Highway Department page",
    url: SRC.roads,
  },
  {
    rule: "Two white survey flags from the Highway Department mark both sides of the connection. Stormwater staff check the floodplain, then the area foreman sizes the pipe.",
    plan: "Pick up the flags with the permit and set them before the foreman's visit.",
    status: "planned",
    authority: "highway",
    source: "Driveway Connection Permit, items 9 and 10; Highway Department page",
    url: SRC.roads,
  },
  {
    rule: "After the pipe is laid, the Highway Department inspects it. Keep the permit receipt: the land disturbance permit asks for it.",
    plan: "Call for inspection before trucks use the entrance, and file the receipt.",
    status: "planned",
    authority: "highway",
    source: "Driveway Connection Permit, item 11; Highway Department page",
    url: SRC.roads,
  },
  {
    rule: "Any work in a county road right of way needs a right of way permit: $100, a bond set by the Highway Superintendent, applied for at least 10 days ahead, void if work does not start within 6 months. The applicant repairs anything damaged.",
    plan: "The curb and sidewalk protection sits in the right of way. Ask whether it needs this permit as well as the driveway permit, and what bond the Superintendent would set.",
    status: "ask",
    authority: "highway",
    source: "Permit for Right of Way",
    url: SRC.row,
  },
  {
    rule: "After approval, the part of the drive inside the public right of way is paved with concrete or asphalt, and a drive meeting the road at 5 percent or steeper is paved 20 feet further in.",
    plan: "The concrete apron at completion. Ask whether the temporary access, which starts behind the sidewalk, triggers paving sooner, and have the engineer read the slope at the road.",
    status: "ask",
    authority: "highway",
    source: "Driveway Connection Permit, item 11",
    url: SRC.driveway,
  },
  {
    rule: "Pipes on private property do not need concrete end treatments.",
    plan: "Riprap at both ends, no headwalls.",
    status: "meets",
    authority: "highway",
    source: "Sumner County, December 4, 2026",
  },

  /* ---- Planning and Engineering ---- */
  {
    rule: "A construction drive has fabric underneath, is at least 50 feet long and 12 feet wide, carries 6 inches of 1½ to 3½ inch rock, uses 3 to 3½ inch rock in the ditch, and crosses on an approved culvert.",
    plan: "60 to 75 feet by 12 feet on filter fabric, with 6 to 8 inches of #3 stone and crusher run on top. Confirm the stone the contractor brings meets the County's 1½ to 3½ inch size.",
    status: "confirm",
    authority: "planning",
    source: "County Land Disturbance Checklist",
    url: SRC.ldpChecklist,
  },
  {
    rule: "A land disturbance permit is generally required at one acre of disturbed ground, but also below an acre in the floodplain or as part of a larger plan. It costs $400, plus $75 for zoning compliance, and lapses if work does not start within 180 days or finish within 18 months of starting.",
    plan: "The temporary access disturbs far less than an acre. Ask whether the floodplain question or the restoration as a whole brings it in, and if so time the start so the curb cut lands inside the 18 months.",
    status: "ask",
    authority: "planning",
    source: "Stormwater Management Resolution 104(2), 104(3)(g); 2026 fee schedule",
    url: SRC.stormwater,
  },
  {
    rule: "Planning and Engineering checks whether the crossing is in a floodplain, floodway or blue line stream. In a flood zone, a floodplain development permit comes first, fill near the top of a stream bank is limited, and the floodway allows no rise at all.",
    plan: "The plans show the flood zone two ways: the cover sheet says 100 year, the survey says Zone X. Settle it before submittal.",
    status: "confirm",
    authority: "planning",
    source: "Driveway Connection Permit; Flood Damage Prevention Provisions 3.3, 5.3, 5.5",
    url: SRC.flood,
  },
  {
    rule: "Streams carry a construction buffer of 30 feet, never under 15. A roadside ditch that runs only after rain is a wet weather conveyance, not a stream, and needs no state stream permit.",
    plan: "Confirm with Planning and Engineering that the ditch along Wolfpack Way is a roadside ditch and not a stream.",
    status: "confirm",
    authority: "planning",
    source: "Stormwater Management Resolution 104(17); Tenn. Comp. R. & Regs. 0400-40-07-.03",
    url: SRC.arap,
  },
  {
    rule: "Soil or stone tracked onto the street is removed by the end of each workday.",
    plan: "The stone ramp is the construction exit. The contractor sweeps Wolfpack Way daily while trucks run.",
    status: "planned",
    authority: "planning",
    source: "Stormwater Management Resolution 104(9)(o)",
    url: SRC.stormwater,
  },

  /* ---- Zoning and Subdivision Regulations ---- */
  {
    rule: "A museum is a permitted use in the Institutional district, under Cultural and Recreation Services.",
    plan: "The parcel is zoned Institutional. The house as a museum is allowed by right.",
    status: "meets",
    authority: "zoning",
    source: "Zoning Resolution, Appendices B and C",
    url: SRC.zoning,
  },
  {
    rule: "A vision triangle at the driveway, 20 feet along the right of way and 15 feet along the drive, is kept clear.",
    plan: "Keep stone piles, equipment, silt fence and new planting out of it.",
    status: "planned",
    authority: "zoning",
    source: "Zoning Resolution, Appendix A",
    url: SRC.zoning,
  },
  {
    rule: "A driveway may be no steeper than 20 percent.",
    plan: "The engineer's profile shows a gentle climb from the road to the house, far under the limit.",
    status: "meets",
    authority: "zoning",
    source: "Zoning Resolution 1102",
    url: SRC.zoning,
  },
  {
    rule: "Parking for anything but a house is hard surfaced (asphalt, concrete or another dustless material), or pervious pavers with approval. A museum needs one space for each 800 square feet.",
    plan: "The budget's parking line is for grade and gravel. Ask before building the lot whether gravel is acceptable, or price a hard or pervious surface.",
    status: "ask",
    authority: "zoning",
    source: "Zoning Resolution 1102.E.4; Appendix D",
    url: SRC.zoning,
  },
  {
    rule: "Every building permit except a house needs a site plan, stamped by Tennessee professionals and approved by the Regional Planning Commission. A parking lot with no new building can be approved by staff.",
    plan: "Ask whether the restoration's building permit brings in a site plan. If it does, the drive and the parking belong on it.",
    status: "confirm",
    authority: "zoning",
    source: "Zoning Resolution 1408.C",
    url: SRC.zoning,
  },
  {
    rule: "In a Historic Overlay District, any new parking or driveway area goes to the design review committee first.",
    plan: "Confirm whether the parcel lies in a Historic Overlay District. If it does not, this does not apply.",
    status: "confirm",
    authority: "zoning",
    source: "Zoning Resolution 1505.A",
    url: SRC.zoning,
  },

  /* ---- State of Tennessee ---- */
  {
    rule: "Call Tennessee 811 at least 3 and no more than 10 working days before digging, mark the dig area in white, and refresh the ticket if digging runs past 15 days.",
    plan: "Before the pipe trench.",
    status: "planned",
    authority: "state",
    source: "Underground Utility Damage Prevention Act, Tenn. Code Ann. 65-31-106",
    url: SRC.tn811,
  },
  {
    rule: "State stormwater coverage applies at one acre of disturbed ground or more.",
    plan: "The temporary access disturbs a small fraction of that.",
    status: "meets",
    authority: "state",
    source: "TDEC Construction General Permit; Cornerstone grading note 2",
    url: SRC.exit,
  },
  {
    rule: "A construction exit is clean washed stone on fabric, flared with about a 20 foot turning radius where it meets the road, with a water bar if it slopes toward the road.",
    plan: "Ask how loaded trucks will turn in over a curb that stays uncut, and whether the ramp needs a flare at the sidewalk.",
    status: "ask",
    authority: "state",
    source: "TDEC Erosion Prevention and Sediment Control Handbook 3.3.4",
    url: SRC.exit,
  },
  {
    rule: "Where work touches a sidewalk, an accessible route for pedestrians is kept open.",
    plan: "The plywood keeps the sidewalk usable. Keep it flush, firm and free of mud, since the sidewalk serves the Liberty Creek campus.",
    status: "planned",
    authority: "state",
    source: "MUTCD 6D.01",
    url: SRC.mutcd,
  },
  {
    rule: "A licensed contractor is required for any job of $25,000 or more, materials and labor together.",
    plan: "Each job stays small enough for a local operator. Require proof of insurance either way.",
    status: "meets",
    authority: "state",
    source: "Tennessee Board for Licensing Contractors",
    url: SRC.license,
  },

  /* ---- Our own documents ---- */
  {
    rule: "A stone construction exit goes in before any other construction.",
    plan: "The stone ramp is the construction exit.",
    status: "meets",
    authority: "ours",
    source: "Cornerstone plan notes, erosion control note 4",
  },
  {
    rule: "Access to the property conforms to the state's stream mitigation plan.",
    plan: "The drive stays inside the 50 foot easement and out of the protected mitigation ground.",
    status: "meets",
    authority: "ours",
    source: "Deed, Book 6928, page 761",
  },
  {
    rule: "The plans carry the property's correct address.",
    plan: "The drawings still say 212 Wolfpack Way. The address is 300 Wolfpack Way, settled with the County and the E911 center.",
    status: "confirm",
    authority: "ours",
    source: "Sumner County and E911, November 2026",
  },
];

/* ------------------------------------------------------------------ */
/* THE COST                                                             */
/* ------------------------------------------------------------------ */

/** Planning figures from the December 1, 2026 estimate. Not bids. */
export const phases = [
  {
    label: "Now",
    what: "Pipe, riprap, stone ramp, filter fabric, curb and sidewalk protection, silt fence and the County permit.",
    low: 6150,
    high: 12500,
  },
  {
    label: "At completion",
    what: "Curb cut, lowered curb and concrete apron, gravel on the old driveway, shaping, and one passing spot if needed.",
    low: 5000,
    high: 11000,
  },
] as const;

/** The board's budget lines for the access drive. */
export const budget = [
  { line: "Driveway grade and gravel", amount: 10000 },
  { line: "Curb cut and apron", amount: 5000 },
  { line: "Culvert", amount: 3000 },
] as const;

export const parkingLine = { line: "Parking lot grade and gravel", amount: 20000 };

export const engineering = {
  label: "Engineering and survey",
  amount: 8000,
  note: "Cornerstone Development Services, a flat fee for the existing conditions plat, the legal description and the site plan. Half is paid. It comes from the architecture and engineering budget, not the driveway lines.",
};

/** The engineer's full length design, for comparison. */
export const asDrawn = {
  label: "The full length design, as drawn",
  low: 30000,
  high: 60000,
  note: "The engineer's November 24 drawing builds all 475 feet at once, 18 feet wide, with two poured headwalls, a concrete ramp at the curb and half an acre of topsoil and seed, all before the heavy work begins.",
};

/* ------------------------------------------------------------------ */
/* THE ESTIMATOR                                                        */
/* ------------------------------------------------------------------ */

/**
 * Line items from the December 1, 2026 estimate, sections 4 to 6. The page
 * adds them up live as choices change. `materials` marks what the Friends
 * buy tax free; `optional` items can be switched off; `choice` items take
 * one of their options.
 */
export type EstimateItem = {
  id: string;
  phase: "now" | "later";
  label: string;
  low: number;
  high: number;
  materials?: boolean;
  optional?: boolean;
  choice?: { label: string; low: number; high: number }[];
};

export const estimateItems: EstimateItem[] = [
  {
    id: "pipe", phase: "now", label: "Culvert pipe, about 32 feet", low: 450, high: 900, materials: true,
    choice: [
      { label: "Not settled", low: 450, high: 900 },
      { label: "15 inch", low: 450, high: 450 },
      { label: "18 inch", low: 900, high: 900 },
    ],
  },
  { id: "machine", phase: "now", label: "Machine work: lay the pipe, riprap, build the ramp", low: 2000, high: 4000 },
  { id: "stone", phase: "now", label: "Stone, about 80 to 110 tons", low: 2800, high: 5000, materials: true },
  { id: "fabric", phase: "now", label: "Filter fabric", low: 200, high: 400, materials: true },
  { id: "protect", phase: "now", label: "Curb and sidewalk protection", low: 200, high: 500 },
  { id: "permit", phase: "now", label: "Silt fence and County permit", low: 500, high: 1700 },
  { id: "apron", phase: "later", label: "Curb cut, lowered curb and concrete apron", low: 2000, high: 5000 },
  { id: "crusher", phase: "later", label: "Crusher run on the old driveway", low: 2200, high: 4000, materials: true },
  { id: "shaping", phase: "later", label: "Shaping and packing", low: 500, high: 1250 },
  { id: "passing", phase: "later", label: "One passing spot", low: 300, high: 750, optional: true },
];

/** Engineering, charged to the architecture and engineering line. */
export const engineeringItems = [
  { id: "cornerstone", label: "Cornerstone contract", low: 8000, high: 8000 },
  { id: "redraw", label: "Fourth drawing, if outside the fee", low: 0, high: 1500 },
  { id: "stakes", label: "Grade stakes, if not included", low: 0, high: 1000 },
] as const;

/** Tennessee and Sumner County sales tax, the rate on the Friends' own supplier quote. */
export const salesTaxRate = 0.0975;
