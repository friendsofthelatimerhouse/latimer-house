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
    body: "A plastic pipe about 32 feet long laid in the ditch, bedded in stone and buried deep enough to carry loaded dump trucks. County guidance is 15 to 18 inches. The engineer has to confirm the size before the County will issue the permit.",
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
  parts?: PartId[];
}[] = [
  {
    title: "Record the deed and the access easement",
    status: "done",
    when: "August 27, 2026",
    note: "The house, its parcel and a 50 foot easement from Wolfpack Way passed to the Friends of the Latimer House.",
    parts: ["easement", "house"],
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
    note: "County guidance is 15 to 18 inches. Earlier calculations called for 24. The County's permit requires an engineer to settle it.",
    parts: ["culvert"],
  },
  {
    title: "Apply for the permits",
    status: "next",
    when: "Once the drawing is final",
    note: "Zoning compliance and a floodplain check with Planning and Engineering, a land disturbance permit if one is required, and the driveway connection permit from the Highway Department.",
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
    note: "Utility locates at least 72 hours before digging. Then the curb protection, pipe, riprap, stone ramp and silt fence, and a County inspection of the culvert.",
    parts: ["protect", "culvert", "riprap", "ramp", "silt"],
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
  },
];

/* ------------------------------------------------------------------ */
/* THE RULES                                                            */
/* ------------------------------------------------------------------ */

export type RuleStatus = "meets" | "planned" | "confirm" | "ask";

/**
 * The plan checked against the County's driveway permit, the engineer's own
 * plan notes and the deed. "ask" means the plan and the rule disagree, or
 * the rule may not fit, and the County has to say which way it goes.
 */
export const rules: {
  rule: string;
  plan: string;
  status: RuleStatus;
  source: string;
}[] = [
  {
    rule: "Culverts must be at least 15 inches across.",
    plan: "15 to 18 inch plastic pipe.",
    status: "meets",
    source: "Driveway Connection Permit, item 10",
  },
  {
    rule: "Culverts must be 20 to 30 feet long.",
    plan: "About 32 feet, which is longer than the form allows. Ask whether the limit applies to a pipe outside the right of way, or shorten it.",
    status: "ask",
    source: "Driveway Connection Permit, item 10",
  },
  {
    rule: "A culvert outside the public right of way that serves a public road must be sized by a professional civil engineer, at the owner's expense.",
    plan: "Cornerstone to confirm the size on the fourth drawing.",
    status: "confirm",
    source: "Driveway Connection Permit, items 3 and 5",
  },
  {
    rule: "Planning and Engineering checks whether the crossing is in a floodplain, floodway or blue line stream.",
    plan: "The plans show the flood zone two ways: the cover sheet says 100 year, the survey says Zone X. Settle it before submittal.",
    status: "confirm",
    source: "Driveway Connection Permit, introduction and item 2",
  },
  {
    rule: "A land disturbance permit is generally the first step, though an entrance to a field may not need one.",
    plan: "Ask whether work this small needs one.",
    status: "ask",
    source: "Driveway Connection Permit, introduction",
  },
  {
    rule: "Pipes on private property do not need concrete end treatments.",
    plan: "Riprap at both ends, no headwalls.",
    status: "meets",
    source: "Sumner County, December 4, 2026",
  },
  {
    rule: "A driveway connection permit, $150 for a new pipe, covers sizing and inspection, and is good for 12 months.",
    plan: "The curb cut waits for completion, likely more than a year after the permit. Plan on a renewal, or ask whether two permits are better.",
    status: "ask",
    source: "Driveway Connection Permit, header and item 7",
  },
  {
    rule: "White survey flags from the Highway Department mark both sides of the connection.",
    plan: "Pick them up with the permit.",
    status: "planned",
    source: "Driveway Connection Permit, item 9",
  },
  {
    rule: "The Highway Department inspects the culvert before it is approved.",
    plan: "Inspection after the pipe is laid and before trucks use it.",
    status: "planned",
    source: "Driveway Connection Permit, items 7 and 11",
  },
  {
    rule: "After approval, the part of the drive inside the public right of way is paved with concrete or asphalt.",
    plan: "The concrete apron at completion. Ask whether the temporary access, which starts behind the sidewalk, triggers it sooner.",
    status: "ask",
    source: "Driveway Connection Permit, item 11",
  },
  {
    rule: "A drive that meets the right of way at a 5 percent slope or more is paved 20 feet further in.",
    plan: "The engineer to read the slope at the road off the profile.",
    status: "confirm",
    source: "Driveway Connection Permit, item 11",
  },
  {
    rule: "A stone construction exit goes in before any other construction.",
    plan: "The stone ramp is the construction exit.",
    status: "meets",
    source: "Cornerstone plan notes, erosion control note 4",
  },
  {
    rule: "State stormwater coverage applies at one acre of disturbed ground or more.",
    plan: "The temporary access disturbs a small fraction of that.",
    status: "meets",
    source: "Cornerstone plan notes, grading note 2",
  },
  {
    rule: "Call Tennessee 811 at least 72 hours before digging.",
    plan: "Before the pipe trench.",
    status: "planned",
    source: "Cornerstone plan notes, site demolition note 1",
  },
  {
    rule: "Access to the property conforms to the state's stream mitigation plan.",
    plan: "The drive stays inside the 50 foot easement and out of the protected mitigation ground.",
    status: "meets",
    source: "Deed, Book 6928, page 761",
  },
  {
    rule: "The plans carry the property's correct address.",
    plan: "The drawings still say 212 Wolfpack Way. The address is 300 Wolfpack Way, settled with the County and the E911 center.",
    status: "confirm",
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
