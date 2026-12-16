import { AREAS_CONFIRMED } from "@/lib/constants";

export type PriorityAreaKey = "gachibowli" | "kondapur" | "kukatpally";

export type AreaComboEntry = {
  areaKey: PriorityAreaKey;
  areaName: string;
  areaRoute: string;
  serviceSlug: string;
  serviceTitle: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  scenarioHeading: string;
  scenarioCopy: string;
  substrateNote: string;
  materialAdvice: string;
  checks: readonly string[];
  faqs: readonly { question: string; answer: string }[];
};

export const PRIORITY_AREAS: Record<
  PriorityAreaKey,
  { name: string; route: string; confirmed: boolean }
> = {
  gachibowli: { name: "Gachibowli", route: "/safety-nets-gachibowli", confirmed: false },
  kondapur: { name: "Kondapur", route: "/safety-nets-kondapur", confirmed: false },
  kukatpally: { name: "Kukatpally", route: "/safety-nets-kukatpally", confirmed: false },
};

export const AREA_COMBOS: readonly AreaComboEntry[] = [
  // --- GACHIBOWLI (6) ---
  {
    areaKey: "gachibowli",
    areaName: "Gachibowli",
    areaRoute: "/safety-nets-gachibowli",
    serviceSlug: "balcony-safety-nets",
    serviceTitle: "Balcony Safety Nets",
    metaTitle: "Balcony Safety Nets in Gachibowli | AMJ Safety Net",
    metaDescription: "High-floor balcony safety nets in Gachibowli, Hyderabad. Glass-railing-safe concrete anchors & sample coils on site.",
    h1: "Balcony Safety Nets in Gachibowli, Hyderabad",
    lead: "Wind-taut polymer balcony enclosures anchored into solid RCC beams across elevated Gachibowli apartment towers.",
    scenarioHeading: "Why Gachibowli Towers Require Concrete-First Anchoring",
    scenarioCopy:
      "Elevated flats in Gachibowli commonly feature toughened glass balcony railings beneath tall open ceilings. Because glass panels cannot be drilled and ceiling boards often drop below structural slabs, our measuring visit locates solid concrete lintels and pillar returns so netting holds steadily against crosswinds.",
    substrateNote: "Fasteners sit in RCC concrete curbs and side masonry—zero clamping on glass.",
    materialAdvice: "Compare fine clear nylon against UV-treated braided HDPE against your own balcony light.",
    checks: [
      "Measure clear soffit height past false-ceiling drops.",
      "Trace L-shaped side returns for gap-free perimeter lacing.",
      "Review society gate-pass hours before scheduling drilling.",
    ],
    faqs: [
      {
        question: "Can balcony nets be installed on glass-railing towers in Gachibowli?",
        answer: "Yes. Hooks anchor strictly into concrete slab lips, side walls, and upper RCC beams so tempered glass stays untouched.",
      },
      {
        question: "Which twine handles upper-floor wind gusts in Gachibowli best?",
        answer: "UV-treated braided HDPE handles strong afternoon gusts and direct sun especially well on exposed upper balconies.",
      },
    ],
  },
  {
    areaKey: "gachibowli",
    areaName: "Gachibowli",
    areaRoute: "/safety-nets-gachibowli",
    serviceSlug: "children-safety-nets",
    serviceTitle: "Children Safety Nets",
    metaTitle: "Children Safety Nets in Gachibowli | AMJ Safety Net",
    metaDescription: "Child balcony & duplex stair safety nets in Gachibowli, Hyderabad. Soft polymer mesh anchored cleanly on site.",
    h1: "Children Safety Nets in Gachibowli, Hyderabad",
    lead: "Eliminate climbable railing gaps and open stair drops in Gachibowli family flats without blocking natural daylight.",
    scenarioHeading: "Closing Toddler Climb Zones in Modern Flats",
    scenarioCopy:
      "Corner apartments and duplex units in Gachibowli often combine low patio seating beside waist-high balustrades with open interior railings. Soft knotted or monofilament netting closes vertical headroom cleanly without introducing sharp welded edges.",
    substrateNote: "Tight border cord tension stops young children from lifting lower net edges.",
    materialAdvice: "Smooth polymer twine keeps hands safe around bedrooms, play spaces, and balconies.",
    checks: [
      "Seal base gaps beneath bottom horizontal railing bars.",
      "Check bedroom window sills located next to kids' beds.",
      "Inspect anchor spacing across wide living-room sit-outs.",
    ],
    faqs: [
      {
        question: "Are child nets soft enough for indoor duplex stairs in Gachibowli?",
        answer: "Yes. Smooth copolymer strands wrap cleanly around indoor rails without sharp metal burrs.",
      },
      {
        question: "Can both balconies and kids' bedroom windows be covered together?",
        answer: "Yes, every balcony and window opening is measured in a single site visit.",
      },
    ],
  },
  {
    areaKey: "gachibowli",
    areaName: "Gachibowli",
    areaRoute: "/safety-nets-gachibowli",
    serviceSlug: "pet-safety-nets",
    serviceTitle: "Pet Safety Nets",
    metaTitle: "Pet Safety Nets in Gachibowli | AMJ Safety Net",
    metaDescription: "Cat & dog balcony safety nets in Gachibowli, Hyderabad. Four-edge sealed heavy polymer mesh measured on site.",
    h1: "Pet Safety Nets in Gachibowli, Hyderabad",
    lead: "Four-edge sealed balcony and window enclosures tailored for indoor cats and small dogs in Gachibowli high-rises.",
    scenarioHeading: "Stopping Bottom-Edge Slips on Elevated Sit-Outs",
    scenarioCopy:
      "Curious indoor cats quickly test the narrow gap between a glass railing bottom edge and floor tiles. In Gachibowli apartments, we seal all four sides continuously with thicker polymer twine so paws cannot lift or slip beneath the border.",
    substrateNote: "Close-spaced base anchors eliminate under-rail crawl spaces.",
    materialAdvice: "Heavier HDPE or thick nylon resists scratching better than lightweight bird screens.",
    checks: [
      "Check floor-to-glass clearance under balcony balustrades.",
      "Measure utility doors and sliding bedroom windows pets access.",
      "Select tighter aperture spacing for kittens or toy breeds.",
    ],
    faqs: [
      {
        question: "Will cats chew or push under pet nets in Gachibowli apartments?",
        answer: "We bring thicker HDPE samples and anchor bottom border ropes closely along floor curbs to close under-rail gaps.",
      },
      {
        question: "Can sliding utility doors also get pet mesh?",
        answer: "Yes. Adjacent wash-area openings and bedroom windows can be secured in the same visit.",
      },
    ],
  },
  {
    areaKey: "gachibowli",
    areaName: "Gachibowli",
    areaRoute: "/safety-nets-gachibowli",
    serviceSlug: "pigeon-safety-nets",
    serviceTitle: "Pigeon Safety Nets",
    metaTitle: "Pigeon Safety Nets in Gachibowli | AMJ Safety Net",
    metaDescription: "Pigeon safety nets in Gachibowli for utility balconies, AC ledges & shafts. Zero-gap bird netting by AMJ Safety Net.",
    h1: "Pigeon Safety Nets in Gachibowli, Hyderabad",
    lead: "Keep pigeons out of recessed utility wash bays, AC condenser niches, and service ducts across Gachibowli flats.",
    scenarioHeading: "Protecting Recessed AC & Laundry Corners",
    scenarioCopy:
      "Tower layouts in Gachibowli often tuck split-AC outdoor units and laundry lines inside sheltered narrow utility balconies—prime nesting corners for pigeons. Continuous edge lacing around copper pipes blocks entry while keeping exhaust airflow unobstructed.",
    substrateNote: "Precision cutouts seal tightly around drainpipes and AC lines.",
    materialAdvice: "Low-visibility bird mesh keeps front elevations neat and society-friendly.",
    checks: [
      "Inspect overhead pipe entries and condenser bracket clearances.",
      "Leave clean slack-free tension across tall utility shafts.",
      "Ensure AC service panels remain reachable when needed.",
    ],
    faqs: [
      {
        question: "Do pigeon nets affect split-AC cooling on Gachibowli utility ledges?",
        answer: "No. Open-weave netting lets hot condenser air pass freely while blocking birds from nesting behind brackets.",
      },
      {
        question: "Can main balconies and utility wash areas use different mesh gauges?",
        answer: "Yes, many residents pair discreet clear nylon on main sit-outs with sturdy HDPE on utility shafts.",
      },
    ],
  },
  {
    areaKey: "gachibowli",
    areaName: "Gachibowli",
    areaRoute: "/safety-nets-gachibowli",
    serviceSlug: "balcony-invisible-grills",
    serviceTitle: "Balcony Invisible Grills",
    metaTitle: "Balcony Invisible Grills in Gachibowli | AMJ Safety Net",
    metaDescription: "SS316 balcony invisible grills in Gachibowli, Hyderabad. Marine stainless cables in slim aluminum tracks.",
    h1: "Balcony Invisible Grills in Gachibowli, Hyderabad",
    lead: "Architectural SS316 cable barriers engineered for unobstructed skyline views on Gachibowli apartment balconies.",
    scenarioHeading: "Keeping High-Rise Views Crisp Without Heavy Bars",
    scenarioCopy:
      "Many residential towers in Gachibowli restrict welded iron grills to preserve clean exterior facades. Slim nylon-sheathed SS316 stainless wires inside compact aluminum tracks deliver rigid vertical containment while blending naturally into skyline vistas.",
    substrateNote: "Tracks anchor strictly into solid RCC beams and structural parapet curbs.",
    materialAdvice: "Vertical wire orientation prevents climbable horizontal footholds.",
    checks: [
      "Verify overhead RCC beam position behind false ceilings.",
      "Confirm vertical cable spacing matched to child or pet needs.",
      "Plan intermediate horizontal cross-stiffeners on extra-tall spans.",
    ],
    faqs: [
      {
        question: "Are balcony invisible grills allowed by Gachibowli gated societies?",
        answer: "Slim coated SS316 cables generally satisfy society facade guidelines since they add minimal visual bulk.",
      },
      {
        question: "Do SS316 invisible grill wires rust during Hyderabad monsoons?",
        answer: "Marine-grade SS316 cores with protective nylon sheathing resist rain moisture and wipe clean easily.",
      },
    ],
  },
  {
    areaKey: "gachibowli",
    areaName: "Gachibowli",
    areaRoute: "/safety-nets-gachibowli",
    serviceSlug: "window-invisible-grills",
    serviceTitle: "Window Invisible Grills",
    metaTitle: "Window Invisible Grills in Gachibowli | AMJ Safety Net",
    metaDescription: "SS316 window invisible grills in Gachibowli, Hyderabad. Sliding & panoramic bedroom window safety wires.",
    h1: "Window Invisible Grills in Gachibowli, Hyderabad",
    lead: "Sleek SS316 safety cables mounted clear of three-track UPVC sliders and tall bedroom windows in Gachibowli.",
    scenarioHeading: "Protecting Full-Height Sliding Windows Clear of Mosquito Tracks",
    scenarioCopy:
      "Apartments across Gachibowli frequently feature wide three-track UPVC windows lacking exterior iron grilles. Our technician checks outer reveal depth so slim aluminum channels mount neatly without interfering with glass shutters or sliding mosquito screens.",
    substrateNote: "Outer masonry reveal mounting preserves full window shutter travel.",
    materialAdvice: "Slim coated stainless steel keeps bedrooms bright and airy.",
    checks: [
      "Measure sill clearance outside sliding mosquito mesh tracks.",
      "Match vertical or horizontal wire orientation to window height.",
      "Inspect stucco or concrete reveal condition before drilling.",
    ],
    faqs: [
      {
        question: "Will window invisible grills block my sliding mosquito net in Gachibowli?",
        answer: "No. We measure track offsets on site so invisible grill channels sit clear of moving glass and mesh panels.",
      },
      {
        question: "How long does fitting window invisible grills take for a 3BHK flat?",
        answer: "Usually half a day depending on the number of bedroom and living-room window bays.",
      },
    ],
  },

  // --- KONDAPUR (6) ---
  {
    areaKey: "kondapur",
    areaName: "Kondapur",
    areaRoute: "/safety-nets-kondapur",
    serviceSlug: "balcony-safety-nets",
    serviceTitle: "Balcony Safety Nets",
    metaTitle: "Balcony Safety Nets in Kondapur | AMJ Safety Net",
    metaDescription: "Balcony safety nets in Kondapur, Hyderabad for family apartments & duplex sit-outs. Free site visit by AMJ Safety Net.",
    h1: "Balcony Safety Nets in Kondapur, Hyderabad",
    lead: "Measured nylon and UV-stabilized HDPE balcony safety enclosures tailored for Kondapur family flats and duplexes.",
    scenarioHeading: "All-Round Balcony Security for Kondapur Homes",
    scenarioCopy:
      "Family apartments and standalone blocks across Kondapur commonly feature deep sit-out balconies opening off living and dining spaces. Tensioned polymer netting prevents accidental slips over waist-high walls while letting cross-ventilation cool indoor rooms naturally.",
    substrateNote: "Stainless hooks anchor directly into RCC lintels and parapet brickwork.",
    materialAdvice: "Inspect both clear monofilament and sturdy HDPE samples in daylight.",
    checks: [
      "Check masonry parapet top vs. metal handrail mounting points.",
      "Measure wrap-around corner turns for seamless border tension.",
      "Verify clear soffit access above outdoor clothes-drying lines.",
    ],
    faqs: [
      {
        question: "Can standalone apartment buildings in Kondapur get custom balcony nets?",
        answer: "Yes, we fit both gated society towers and standalone mid-rise apartments across Kondapur.",
      },
      {
        question: "How soon after measurement can installation happen in Kondapur?",
        answer: "Schedule is confirmed right after you approve the written estimate on site.",
      },
    ],
  },
  {
    areaKey: "kondapur",
    areaName: "Kondapur",
    areaRoute: "/safety-nets-kondapur",
    serviceSlug: "children-safety-nets",
    serviceTitle: "Children Safety Nets",
    metaTitle: "Children Safety Nets in Kondapur | AMJ Safety Net",
    metaDescription: "Children safety nets in Kondapur for duplex stairs, balconies & bedroom windows. On-site measurement by AMJ Safety Net.",
    h1: "Children Safety Nets in Kondapur, Hyderabad",
    lead: "Close wide stair balusters, balcony railing bars, and low window sills in Kondapur family residences.",
    scenarioHeading: "Securing Duplex Stairwells & Upper Balconies Together",
    scenarioCopy:
      "Kondapur features many duplex flats and family apartments where open internal staircases and wide sit-out railings create parallel fall risks for toddlers. Combining soft stair-rail netting with full-height balcony netting keeps every level consistent.",
    substrateNote: "Wood stair posts and metal rails are secured neatly without marring interiors.",
    materialAdvice: "Soft knot-stable polymer mesh feels gentle to the touch indoors.",
    checks: [
      "Measure open baluster spans along duplex landings.",
      "Close bottom gap beneath balcony handrails.",
      "Evaluate bedroom windows positioned beside study tables or beds.",
    ],
    faqs: [
      {
        question: "Can indoor wooden staircase railings in Kondapur be netted without heavy drilling?",
        answer: "Yes, border ropes can often lace neatly around sturdy vertical balusters with minimal anchor points.",
      },
      {
        question: "Does children safety netting darken indoor duplex halls?",
        answer: "Fine translucent nylon netting keeps stairwell daylight bright and open.",
      },
    ],
  },
  {
    areaKey: "kondapur",
    areaName: "Kondapur",
    areaRoute: "/safety-nets-kondapur",
    serviceSlug: "pet-safety-nets",
    serviceTitle: "Pet Safety Nets",
    metaTitle: "Pet Safety Nets in Kondapur | AMJ Safety Net",
    metaDescription: "Pet safety nets in Kondapur, Hyderabad for cats & small dogs. Tightly sealed balcony enclosures by AMJ Safety Net.",
    h1: "Pet Safety Nets in Kondapur, Hyderabad",
    lead: "Heavy polymer balcony enclosures built for curious cats and small dogs in Kondapur apartments.",
    scenarioHeading: "Closing Railing Bar Gaps for Small Breeds & Kittens",
    scenarioCopy:
      "Mid-rise apartments in Kondapur frequently have vertical or horizontal metal railing bars wide enough for kittens and small dogs to squeeze through. Four-edge laced pet netting covers the full opening from floor curb to ceiling beam.",
    substrateNote: "Close hook spacing along base parapets stops pets from prying edges open.",
    materialAdvice: "Choose thicker braided HDPE strands where cats frequently climb or paw.",
    checks: [
      "Measure gap width between lower railing bars and floor tiles.",
      "Include open kitchen utility doors if pets roam unsupervised.",
      "Pick smaller mesh square size suited for kittens.",
    ],
    faqs: [
      {
        question: "Can metal-bar balcony railings in Kondapur be sealed completely for cats?",
        answer: "Yes, we run the mesh from slab floor to ceiling soffit and tie bottom borders tightly.",
      },
      {
        question: "Do you bring thick pet-grade mesh samples to Kondapur homes?",
        answer: "Yes, our technician carries multiple twine thicknesses during the free survey.",
      },
    ],
  },
  {
    areaKey: "kondapur",
    areaName: "Kondapur",
    areaRoute: "/safety-nets-kondapur",
    serviceSlug: "pigeon-safety-nets",
    serviceTitle: "Pigeon Safety Nets",
    metaTitle: "Pigeon Safety Nets in Kondapur | AMJ Safety Net",
    metaDescription: "Pigeon safety nets in Kondapur, Hyderabad for wash balconies, AC ledges & shafts. Humane bird netting on site.",
    h1: "Pigeon Safety Nets in Kondapur, Hyderabad",
    lead: "Stop pigeons nesting behind washing machines and split-AC condensers in Kondapur residential flats.",
    scenarioHeading: "Keeping Laundry Balconies & Duct Shafts Hygienic",
    scenarioCopy:
      "Dense apartment clusters in Kondapur see heavy pigeon movement around kitchen utility balconies and vertical plumbing shafts. Taut anti-bird netting seals off open recesses cleanly without interfering with laundry drying or exhaust fans.",
    substrateNote: "Custom cutouts wrap closely around exterior AC piping.",
    materialAdvice: "UV-treated netting holds steady against sunny utility walls.",
    checks: [
      "Inspect wash-balcony ceiling beams and side recess walls.",
      "Seal around kitchen exhaust vents and plumbing pipes.",
      "Ensure split-AC airflow stays completely unobstructed.",
    ],
    faqs: [
      {
        question: "How long does pigeon netting a utility balcony in Kondapur take?",
        answer: "Most single wash balconies finish within two hours once measurements are confirmed.",
      },
      {
        question: "Will pigeons get trapped in the mesh?",
        answer: "No. Tightly tensioned netting acts as a clean exterior wall barrier that turns birds away.",
      },
    ],
  },
  {
    areaKey: "kondapur",
    areaName: "Kondapur",
    areaRoute: "/safety-nets-kondapur",
    serviceSlug: "balcony-invisible-grills",
    serviceTitle: "Balcony Invisible Grills",
    metaTitle: "Balcony Invisible Grills in Kondapur | AMJ Safety Net",
    metaDescription: "SS316 balcony invisible grills in Kondapur, Hyderabad. Sleek wire railings measured on site by AMJ Safety Net.",
    h1: "Balcony Invisible Grills in Kondapur, Hyderabad",
    lead: "Slim coated SS316 stainless steel wires fitted cleanly along Kondapur apartment balconies.",
    scenarioHeading: "Modern Protection for Living-Room Sit-Outs",
    scenarioCopy:
      "Homeowners upgrading newer Kondapur apartments increasingly pick SS316 invisible grills on primary living-room balconies for crisp sightlines and easy cleaning, while pairing utility balconies with polymer bird netting.",
    substrateNote: "Aluminum channels anchor solidly into RCC parapets and ceiling slabs.",
    materialAdvice: "Coated marine-grade stainless steel wipes clean with a damp cloth.",
    checks: [
      "Verify concrete parapet width for flush track mounting.",
      "Confirm vertical cable spacing for child or pet safety.",
      "Check society elevation guidelines ahead of fitting.",
    ],
    faqs: [
      {
        question: "Can I install invisible grills on the front balcony and polymer net on the utility balcony in Kondapur?",
        answer: "Yes, combining both systems in one visit is very common among Kondapur flat owners.",
      },
      {
        question: "Are the cables safe around children?",
        answer: "Nylon-coated SS316 cables have smooth surfaces and tight vertical spacing.",
      },
    ],
  },
  {
    areaKey: "kondapur",
    areaName: "Kondapur",
    areaRoute: "/safety-nets-kondapur",
    serviceSlug: "window-invisible-grills",
    serviceTitle: "Window Invisible Grills",
    metaTitle: "Window Invisible Grills in Kondapur | AMJ Safety Net",
    metaDescription: "SS316 window invisible grills in Kondapur, Hyderabad for bedroom & living windows. Call AMJ Safety Net.",
    h1: "Window Invisible Grills in Kondapur, Hyderabad",
    lead: "Slim SS316 safety wires fitted beside sliding and casement windows in Kondapur family residences.",
    scenarioHeading: "Bright, Airy Bedroom Windows Without Bulky Iron",
    scenarioCopy:
      "Older and newer flats in Kondapur with unbarred UPVC windows benefit from slim stainless steel cables that keep breezes flowing into bedrooms while guarding against accidental window falls.",
    substrateNote: "Channels mount outside sliding shutter grooves so windows glide freely.",
    materialAdvice: "Matches contemporary apartment window frames cleanly.",
    checks: [
      "Measure sill depth and outer reveal masonry quality.",
      "Check casement swing or sliding direction before track placement.",
      "Inspect multiple bedroom windows in a single visit.",
    ],
    faqs: [
      {
        question: "Can window invisible grills be fitted on existing UPVC frames in Kondapur?",
        answer: "Yes, tracks anchor onto surrounding concrete reveals without damaging UPVC profiles.",
      },
      {
        question: "Do window wires block sunlight or breezes?",
        answer: "No, thin spaced cables leave virtually all natural light and airflow open.",
      },
    ],
  },

  // --- KUKATPALLY (6) ---
  {
    areaKey: "kukatpally",
    areaName: "Kukatpally",
    areaRoute: "/safety-nets-kukatpally",
    serviceSlug: "balcony-safety-nets",
    serviceTitle: "Balcony Safety Nets",
    metaTitle: "Balcony Safety Nets in Kukatpally | AMJ Safety Net",
    metaDescription: "Balcony safety nets in Kukatpally, Hyderabad for apartments & independent houses. On-site survey by AMJ Safety Net.",
    h1: "Balcony Safety Nets in Kukatpally, Hyderabad",
    lead: "Full-height nylon and UV-treated HDPE balcony safety netting for flats and independent floors in Kukatpally.",
    scenarioHeading: "Built for Both Older Masonry & Newer Tower Balconies",
    scenarioCopy:
      "Kukatpally includes established concrete-parapet apartment blocks alongside newer glass-railing residences. Our technician checks mortar firmness and overhead RCC beams on site so anchors sit solidly across both older and newer construction.",
    substrateNote: "Stainless eyelets anchor into sound concrete and brick mortar.",
    materialAdvice: "Choose transparent nylon for subtle views or braided HDPE for sunny exposures.",
    checks: [
      "Sound-check older masonry walls before placing wall plugs.",
      "Measure multi-bay veranda widths segment by segment.",
      "Review sample coils in afternoon balcony light.",
    ],
    faqs: [
      {
        question: "Can older independent G+2 houses in Kukatpally get balcony nets?",
        answer: "Yes, we fit verandas, terrace parapets, and exterior stairs on independent houses as well as apartments.",
      },
      {
        question: "How is pricing calculated for Kukatpally balconies?",
        answer: "Estimates are prepared on site from exact measured square footage and selected material grade.",
      },
    ],
  },
  {
    areaKey: "kukatpally",
    areaName: "Kukatpally",
    areaRoute: "/safety-nets-kukatpally",
    serviceSlug: "children-safety-nets",
    serviceTitle: "Children Safety Nets",
    metaTitle: "Children Safety Nets in Kukatpally | AMJ Safety Net",
    metaDescription: "Children safety nets in Kukatpally, Hyderabad for low parapets, balconies & stairs. Measured on site by AMJ Safety Net.",
    h1: "Children Safety Nets in Kukatpally, Hyderabad",
    lead: "Protect toddlers around low balcony walls, open railings, and indoor stairways in Kukatpally homes.",
    scenarioHeading: "Upgrading Low Parapets & Wide Railings for Young Kids",
    scenarioCopy:
      "Many mid-rise flats and independent homes in Kukatpally have waist-level concrete walls topped with wide iron bar rails. Full-height child safety netting removes climbable gaps while keeping fresh air circulating through rooms.",
    substrateNote: "Perimeter cord tension keeps edges firm from top to bottom.",
    materialAdvice: "Soft polymer mesh has zero sharp weld joints.",
    checks: [
      "Inspect railing bar spacing and footholds.",
      "Include open upper staircase landings if present.",
      "Secure low bedroom windows overlooking busy lanes.",
    ],
    faqs: [
      {
        question: "Can child nets be fitted over existing iron balcony grilles in Kukatpally?",
        answer: "Yes, we lace netting cleanly over open grille gaps or from the handrail up to the ceiling slab.",
      },
      {
        question: "Are the nets safe if children lean briefly against them?",
        answer: "Tensioned anchors hold edges securely, though adult supervision near balconies always remains important.",
      },
    ],
  },
  {
    areaKey: "kukatpally",
    areaName: "Kukatpally",
    areaRoute: "/safety-nets-kukatpally",
    serviceSlug: "pet-safety-nets",
    serviceTitle: "Pet Safety Nets",
    metaTitle: "Pet Safety Nets in Kukatpally | AMJ Safety Net",
    metaDescription: "Pet safety nets in Kukatpally, Hyderabad for cats and dogs. Heavy polymer enclosures fitted by AMJ Safety Net.",
    h1: "Pet Safety Nets in Kukatpally, Hyderabad",
    lead: "Secure balconies and open verandas for indoor cats and small dogs in Kukatpally apartments and houses.",
    scenarioHeading: "Heavy Polymer Containment for Active Pets",
    scenarioCopy:
      "Whether your home in Kukatpally has an open apartment balcony or an upper-floor veranda in an independent house, four-edge sealed pet netting lets cats and small dogs enjoy outdoor air safely without slipping over parapet ledges.",
    substrateNote: "Dense bottom-edge lacing seals narrow railing gaps.",
    materialAdvice: "Heavier braided HDPE resists pawing and sun wear.",
    checks: [
      "Check bottom parapet height and rail spacing.",
      "Cover adjacent utility or window openings pets reach.",
      "Inspect sample cord strength during the free visit.",
    ],
    faqs: [
      {
        question: "Which net lasts better for dogs or cats on sunny Kukatpally balconies?",
        answer: "UV-treated heavy braided HDPE handles sun exposure and active pet contact very well.",
      },
      {
        question: "Can rented flats in Kukatpally install pet safety nets?",
        answer: "Yes, small perimeter wall plugs leave minimal marks and are easy to patch later.",
      },
    ],
  },
  {
    areaKey: "kukatpally",
    areaName: "Kukatpally",
    areaRoute: "/safety-nets-kukatpally",
    serviceSlug: "pigeon-safety-nets",
    serviceTitle: "Pigeon Safety Nets",
    metaTitle: "Pigeon Safety Nets in Kukatpally | AMJ Safety Net",
    metaDescription: "Pigeon safety nets in Kukatpally, Hyderabad for wash balconies, AC units & ducts. Call AMJ Safety Net.",
    h1: "Pigeon Safety Nets in Kukatpally, Hyderabad",
    lead: "Keep balconies, AC brackets, and utility shafts free from pigeon nesting across Kukatpally residences.",
    scenarioHeading: "Stopping Roosting Around Laundry Areas & AC Units",
    scenarioCopy:
      "Dense apartment clusters in Kukatpally experience frequent pigeon roosting on AC outdoor brackets, overhead pipes, and wash balconies. Tight zero-gap anti-bird netting blocks birds out cleanly while keeping washing areas bright and ventilated.",
    substrateNote: "Sealed cutouts around copper pipes prevent birds squeezing past edges.",
    materialAdvice: "Fine polymer mesh stays discreet from neighboring blocks.",
    checks: [
      "Measure full wash-balcony ceiling and wall drops.",
      "Seal narrow vertical plumbing shafts cleanly.",
      "Leave AC condenser exhaust flow completely free.",
    ],
    faqs: [
      {
        question: "Can both front and utility balconies in Kukatpally be pigeon-netted in one visit?",
        answer: "Yes, our team measures and installs across all affected balconies in a single appointment.",
      },
      {
        question: "How do I clean bird netting over a laundry balcony?",
        answer: "Lightly brush away dry dust or rinse with plain water whenever needed.",
      },
    ],
  },
  {
    areaKey: "kukatpally",
    areaName: "Kukatpally",
    areaRoute: "/safety-nets-kukatpally",
    serviceSlug: "balcony-invisible-grills",
    serviceTitle: "Balcony Invisible Grills",
    metaTitle: "Balcony Invisible Grills in Kukatpally | AMJ Safety Net",
    metaDescription: "SS316 balcony invisible grills in Kukatpally, Hyderabad. Clean vertical cable barriers measured on site.",
    h1: "Balcony Invisible Grills in Kukatpally, Hyderabad",
    lead: "Upgrade Kukatpally apartment balconies with slim marine-grade SS316 invisible grill wires.",
    scenarioHeading: "Sleek Fall Barriers Without Heavy Mild-Steel Grilles",
    scenarioCopy:
      "Residents upgrading apartments in Kukatpally often prefer SS316 invisible grills over rust-prone welded iron bars. Compact aluminum channels mount neatly onto concrete curbs and soffit beams, maintaining airy daylight across living spaces.",
    substrateNote: "Anchored into solid RCC concrete rather than hollow plaster.",
    materialAdvice: "Nylon-coated SS316 strands resist corrosion and wipe clean easily.",
    checks: [
      "Inspect upper concrete beam reach and parapet lip.",
      "Choose vertical wire spacing suited for children or pets.",
      "Verify corner track alignment on L-shaped balconies.",
    ],
    faqs: [
      {
        question: "Can older apartments in Kukatpally switch from open railings to invisible grills?",
        answer: "Yes, provided top and bottom mounting surfaces have sound concrete or structural framing.",
      },
      {
        question: "Do invisible grills block breeze on summer evenings?",
        answer: "Not at all—thin spaced wires allow full airflow into living rooms.",
      },
    ],
  },
  {
    areaKey: "kukatpally",
    areaName: "Kukatpally",
    areaRoute: "/safety-nets-kukatpally",
    serviceSlug: "window-invisible-grills",
    serviceTitle: "Window Invisible Grills",
    metaTitle: "Window Invisible Grills in Kukatpally | AMJ Safety Net",
    metaDescription: "SS316 window invisible grills in Kukatpally, Hyderabad for bedroom & living windows. Free site measurement.",
    h1: "Window Invisible Grills in Kukatpally, Hyderabad",
    lead: "Protect sliding and casement home windows across Kukatpally using slim coated SS316 cables.",
    scenarioHeading: "Safe Open Windows for Bedrooms & Study Rooms",
    scenarioCopy:
      "Modern flats in Kukatpally with wide UPVC or aluminum windows often lack exterior safety bars. Window invisible grills provide reliable fall protection along open sills while preserving bedroom views and easy window cleaning.",
    substrateNote: "Channels mount outside sliding grooves so glass and mosquito shutters work smoothly.",
    materialAdvice: "Slim coated stainless steel blends discreetly with window frames.",
    checks: [
      "Measure sill depth and shutter opening direction.",
      "Check masonry edges around multi-bay bedroom windows.",
      "Inspect wire samples against indoor lighting.",
    ],
    faqs: [
      {
        question: "Do window invisible grills interfere with curtain rods or blinds inside Kukatpally flats?",
        answer: "No. They mount on the exterior sill or reveal, keeping interior blinds and curtains completely clear.",
      },
      {
        question: "How do I book a window grill measurement in Kukatpally?",
        answer: "Call +91 99892 80951 or +91 91821 93282 to arrange a free visit.",
      },
    ],
  },
];

export function findAreaCombo(area: string, service: string): AreaComboEntry | undefined {
  return AREA_COMBOS.find(
    (entry) => entry.areaKey === area && entry.serviceSlug === service
  );
}

export function isComboIndexable(areaKey: PriorityAreaKey): boolean {
  return AREAS_CONFIRMED && PRIORITY_AREAS[areaKey].confirmed;
}
