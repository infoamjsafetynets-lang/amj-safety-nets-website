import { SITE } from "./data/site";

export { SITE_URL, SITE as BUSINESS } from "./data/site";

// 12 residential, utility, and sports services for AMJ Safety Net
export const SERVICES = [
  {
    slug: "balcony-safety-nets",
    title: "Balcony Safety Nets",
    category: "Safety Nets",
    shortDesc:
      "Weather-resistant nylon and HDPE netting fixed from slab ceiling to parapet rail so daylight and cross-ventilation remain open.",
    icon: "balcony",
    keywords: [
      "balcony safety nets hyderabad",
      "apartment balcony net fitting",
      "balcony protection mesh",
    ],
  },
  {
    slug: "children-safety-nets",
    title: "Children Safety Nets",
    category: "Safety Nets",
    shortDesc:
      "Tightly anchored polymer mesh across balcony parapets, duplex stairs, and open upper landings to reduce fall hazards for kids.",
    icon: "children",
    keywords: [
      "children safety nets hyderabad",
      "staircase child barrier net",
      "toddler balcony protection",
    ],
  },
  {
    slug: "pet-safety-nets",
    title: "Pet Safety Nets",
    category: "Safety Nets",
    shortDesc:
      "Perimeter-laced balcony and window netting suited for indoor cats and small dogs enjoying fresh air in multi-floor homes.",
    icon: "pet",
    keywords: [
      "pet safety nets hyderabad",
      "cat balcony barrier net",
      "pet window safety mesh",
    ],
  },
  {
    slug: "pigeon-safety-nets",
    title: "Pigeon Safety Nets",
    category: "Safety Nets",
    shortDesc:
      "Bird-blocking mesh tailored for utility wash bays, sit-outs, window recesses, and AC condenser ledges to deter roosting.",
    icon: "pigeon",
    keywords: [
      "pigeon safety nets hyderabad",
      "bird barrier balcony net",
      "utility area pigeon netting",
    ],
  },
  {
    slug: "balcony-invisible-grills",
    title: "Balcony Invisible Grills",
    category: "Invisible Grills",
    shortDesc:
      "Slim stainless steel SS316 cables tensioned inside aluminum channel tracks for clear outward sightlines without heavy bars.",
    icon: "grill",
    keywords: [
      "balcony invisible grills hyderabad",
      "ss316 balcony cable grill",
      "modern balcony safety wires",
    ],
  },
  {
    slug: "window-invisible-grills",
    title: "Window Invisible Grills",
    category: "Invisible Grills",
    shortDesc:
      "Thin coated SS316 safety wires fitted beside sliding and casement windows to keep rooms bright while preventing accidental slips.",
    icon: "window",
    keywords: [
      "window invisible grills hyderabad",
      "ss316 window safety cables",
      "apartment window wire grill",
    ],
  },
  {
    slug: "duct-area-safety-nets",
    title: "Duct Area Safety Nets",
    category: "Safety Nets",
    shortDesc:
      "Vertical open-shaft netting spanning plumbing chases and multi-floor ventilation wells to stop bird nesting and debris drops.",
    icon: "duct",
    keywords: [
      "duct area safety nets hyderabad",
      "ventilation shaft netting",
      "apartment duct pigeon net",
    ],
  },
  {
    slug: "monkey-safety-nets",
    title: "Monkey Safety Nets",
    category: "Safety Nets",
    shortDesc:
      "Heavy high-tenacity braided enclosures anchored securely around perimeter terraces, duplex decks, and green-belt homes.",
    icon: "monkey",
    keywords: [
      "monkey safety nets hyderabad",
      "heavy duty terrace netting",
      "monkey barrier balcony mesh",
    ],
  },
  {
    slug: "pigeon-bird-spikes",
    title: "Anti-Bird Spikes",
    category: "Bird & Utility",
    shortDesc:
      "Blunt-tipped polycarbonate and stainless base strips mounted on AC tops, compound parapets, and signage ledges to deter perching.",
    icon: "spikes",
    keywords: [
      "anti bird spikes hyderabad",
      "pigeon spikes for balcony ledge",
      "ac unit bird deterrent strips",
    ],
  },
  {
    slug: "ceiling-cloth-hangers",
    title: "Ceiling Cloth Hangers",
    category: "Bird & Utility",
    shortDesc:
      "Pulley-operated overhead drying rods fixed to balcony soffits so laundry dries smoothly above floor walking space.",
    icon: "hanger",
    keywords: [
      "ceiling cloth hangers hyderabad",
      "pulley clothes drying rack",
      "balcony ceiling cloth stand",
    ],
  },
  {
    slug: "sports-nets",
    title: "Sports Nets",
    category: "Bird & Utility",
    shortDesc:
      "Weather-stabilized nylon boundary netting custom-rigged for residential turf zones, box-cricket arenas, and rooftop courts.",
    icon: "sports",
    keywords: [
      "sports nets hyderabad",
      "turf enclosure netting",
      "badminton football barrier net",
    ],
  },
  {
    slug: "cricket-practice-nets",
    title: "Cricket Practice Nets",
    category: "Bird & Utility",
    shortDesc:
      "Heavy-impact braided polymer practice cages built for school grounds, academy turf lanes, and terrace batting enclosures.",
    icon: "cricket",
    keywords: [
      "cricket practice nets hyderabad",
      "cricket batting cage net",
      "rooftop cricket pitch netting",
    ],
  },
] as const;

// Confirmed Greater Hyderabad service localities within ~50 km of Kharmanghat.
export const AREAS_CONFIRMED = true;

export const LOCATIONS = [
  {
    slug: "safety-nets-gachibowli",
    area: "Gachibowli",
    desc: "Balcony netting, child and pet mesh, pigeon screens, and SS316 invisible grills across Gachibowli apartments.",
    confirmed: true,
  },
  {
    slug: "safety-nets-madhapur",
    area: "Madhapur",
    desc: "Anti-pigeon balcony screens, family safety nets, and window invisible grills for homes in Madhapur.",
    confirmed: true,
  },
  {
    slug: "safety-nets-kondapur",
    area: "Kondapur",
    desc: "Floor-to-ceiling balcony nets, staircase child barriers, and SS316 cable grills across Kondapur.",
    confirmed: true,
  },
  {
    slug: "safety-nets-kukatpally",
    area: "Kukatpally",
    desc: "Balcony fall protection, utility pigeon netting, and invisible grills for flats and houses in Kukatpally.",
    confirmed: true,
  },
  {
    slug: "safety-nets-miyapur",
    area: "Miyapur",
    desc: "Custom-measured balcony safety nets, pet netting, and window cable grills serving Miyapur.",
    confirmed: true,
  },
  {
    slug: "safety-nets-manikonda",
    area: "Manikonda",
    desc: "Pet-secure balcony enclosures, bird-blocking mesh, and SS316 invisible grills in Manikonda.",
    confirmed: true,
  },
  {
    slug: "safety-nets-banjara-hills",
    area: "Banjara Hills",
    desc: "Discreet SS316 balcony and window invisible grills alongside clear nylon netting in Banjara Hills.",
    confirmed: true,
  },
  {
    slug: "safety-nets-jubilee-hills",
    area: "Jubilee Hills",
    desc: "Architectural invisible grills and terrace safety netting for independent residences in Jubilee Hills.",
    confirmed: true,
  },
  {
    slug: "safety-nets-kokapet",
    area: "Kokapet",
    desc: "High-rise balcony netting and slim SS316 invisible grill assemblies across Kokapet towers.",
    confirmed: true,
  },
  {
    slug: "safety-nets-secunderabad",
    area: "Secunderabad",
    desc: "Veranda pigeon barriers, balcony safety nets, and window invisible grills across Secunderabad.",
    confirmed: true,
  },
  {
    slug: "safety-nets-kompally",
    area: "Kompally",
    desc: "Duplex balcony nets, pet mesh, pigeon screens, and invisible grills for homes in Kompally.",
    confirmed: true,
  },
  {
    slug: "safety-nets-uppal",
    area: "Uppal",
    desc: "Balcony safety netting, child protection mesh, and SS316 window grills across Uppal.",
    confirmed: true,
  },
  {
    slug: "safety-nets-kharmanghat",
    area: "Kharmanghat",
    desc: "Base service corridor for balcony safety nets, invisible grills, pigeon mesh, and utility installations across Kharmanghat.",
    confirmed: true,
  },
  {
    slug: "safety-nets-lb-nagar",
    area: "LB Nagar",
    desc: "Balcony safety nets, anti-bird protection, and SS316 invisible grills for LB Nagar apartments and independent houses.",
    confirmed: true,
  },
  {
    slug: "safety-nets-dilsukhnagar",
    area: "Dilsukhnagar",
    desc: "Custom-measured balcony safety netting, pigeon nets, and cloth drying hangers in Dilsukhnagar.",
    confirmed: true,
  },
  {
    slug: "safety-nets-vanasthalipuram",
    area: "Vanasthalipuram",
    desc: "Child safety nets, pet protection mesh, and balcony invisible grills across Vanasthalipuram.",
    confirmed: true,
  },
  {
    slug: "safety-nets-nagole",
    area: "Nagole",
    desc: "High-rise balcony safety nets, duct nets, and invisible grill fitting across Nagole residential townships.",
    confirmed: true,
  },
  {
    slug: "safety-nets-attapur",
    area: "Attapur",
    desc: "Pigeon protection nets, pet enclosures, and window invisible grills for Attapur apartments.",
    confirmed: true,
  },
  {
    slug: "safety-nets-sainikpuri",
    area: "Sainikpuri",
    desc: "Balcony nets, monkey protection, bird spikes, and SS316 grills across Sainikpuri and Kapra surroundings.",
    confirmed: true,
  },
] as const;

export const FAQS = [
  {
    question: "What happens during the free site measurement visit?",
    answer: `A technician from ${SITE.name} visits your home in ${SITE.city} with sample net coils and SS316 wire profiles. Each balcony, window, or staircase span is measured in person, mounting surfaces are checked, and a written estimate is shared before any installation begins.`,
  },
  {
    question: "How much time does a standard net or invisible grill installation need?",
    answer:
      "A single residential balcony or utility pigeon net is typically fitted within two to three hours. Multi-window or full-balcony invisible grill work takes longer because aluminum anchor tracks must be leveled, fastened, and cable-tensioned individually.",
  },
  {
    question: "Will my apartment association permit safety nets or invisible grills?",
    answer:
      "Most residential societies accept clear nylon netting and thin SS316 invisible grills because they sit inside balcony boundaries without altering exterior paintwork. Confirming your building management's facade rules beforehand ensures smooth work-pass entry.",
  },
  {
    question: "What routine cleaning do safety nets and invisible grills require?",
    answer:
      "Nylon and HDPE nets can be rinsed lightly with water or dusted with a soft brush whenever city dust accumulates. Nylon-coated SS316 invisible grill cables wipe clean quickly using a damp microfiber cloth.",
  },
] as const;

export const AMJ_STANDARDS = [
  {
    code: "A1",
    title: "In-Person Span Measurement",
    detail:
      "Every railing height, ceiling soffit, and corner return is measured physically on site before quoting any figure.",
  },
  {
    code: "A2",
    title: "Material Sample Comparison",
    detail:
      "Compare nylon monofilament, UV-treated HDPE twine, and coated SS316 steel cables in your own home light.",
  },
  {
    code: "A3",
    title: "Structural Concrete Anchoring",
    detail:
      "Hooks and aluminum channels are drilled into solid RCC beams and structural framing rather than brittle plaster or glass.",
  },
  {
    code: "A4",
    title: "Direct Call & WhatsApp Desk",
    detail: `Reach ${SITE.proprietor} and the ${SITE.city} field team directly on ${SITE.phoneDisplay} or ${SITE.secondaryPhoneDisplay} with zero call-center handoffs.`,
  },
] as const;

export const SITE_WORKFLOW = [
  {
    step: "1",
    title: "Call or WhatsApp",
    desc: `Contact ${SITE.phoneDisplay} or send photos of your balcony or windows for initial material guidance.`,
  },
  {
    step: "2",
    title: "On-Site Survey",
    desc: "We measure each opening accurately, inspect wall surfaces, and share an itemized estimate on site.",
  },
  {
    step: "3",
    title: "Clean Fitment",
    desc: "Stainless anchors or aluminum tracks are installed neatly and laced or tensioned across every edge.",
  },
  {
    step: "4",
    title: "Final Tension Check",
    desc: "You inspect perimeter tightness, corner knots, and cleanup together with our installer at handover.",
  },
] as const;
