export type Guide = {
  slug: string;
  title: string;
  description: string;
  /** The direct answer, shown first. Two sentences, no build-up. */
  answer: string;
  /** Render the size and weight table from products.ts after the answer. */
  sizeTable?: boolean;
  sections: { heading: string; paragraphs?: string[]; list?: string[] }[];
  faqs: { q: string; a: string }[];
  updated: string;
  /** Search phrases for the meta keywords tag only. Never rendered on the page. */
  keywords: string[];
};

export const guides: Guide[] = [
  {
    slug: "hume-pipe-size-weight-chart",
    title: "Hume Pipe Size and Weight Chart (150-2200 mm)",
    description:
      "RCC hume pipe sizes, wall thickness, length and weight per pipe and per metre, 150 mm to 2200 mm, with the class we normally supply for each size.",
    answer:
      "RCC hume pipes are made from 150 mm to 2200 mm internal diameter, in 2 m lengths for small sizes and 2.5 m lengths from 300 mm up. A 600 mm pipe weighs about 815 kg per 2.5 m length (about 326 kg per metre), and a 1200 mm pipe about 2820 kg (about 1128 kg per metre).",
    sizeTable: true,
    sections: [
      {
        heading: "How to read the chart",
        list: [
          "Diameter is the internal diameter, which is what drawings and tenders specify.",
          "Weights are approximate for the class shown. NP4 pipes of the same diameter are heavier than NP3 because of the thicker wall and extra steel.",
          "Weight per metre is the pipe weight divided by its length. Use it to plan crane capacity and how many pipes fit on a trailer.",
        ],
      },
      {
        heading: "Planning transport and lifting",
        paragraphs: [
          "A typical trailer carries around 20 to 25 tonnes. That is roughly 25 to 30 pipes of 600 mm, or 8 pipes of 1200 mm, depending on the vehicle. For sizes above 900 mm, arrange a hydra crane at site, as these pipes cannot be unloaded by hand.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the weight of a 1000 mm hume pipe?",
        a: "About 2050 kg for a 2.5 m NP3 pipe, or roughly 820 kg per metre. NP4 is heavier.",
      },
      {
        q: "What is the standard length of a hume pipe?",
        a: "2.5 m for most sizes. Small diameters up to 250 mm are usually made in 2 m lengths.",
      },
    ],
    keywords: ["hume pipe size chart", "hume pipe weight chart", "rcc pipe weight per metre", "hume pipe sizes in mm", "600 mm hume pipe weight", "1000 mm hume pipe weight", "1200 mm hume pipe weight", "hume pipe dimensions", "hume pipe wall thickness", "hume pipe length"],
    updated: "2026-11-10",
  },
  {
    slug: "hume-pipe-price-factors",
    title: "Hume Pipe Price per Metre: What Decides It",
    description:
      "What sets the price of RCC hume pipes per metre in Telangana: diameter, class, joint type, quantity, distance and unloading. How to get an accurate quote.",
    answer:
      "The price of a hume pipe per metre depends mainly on its diameter and class, because those decide how much concrete and steel go into it. After that, the joint type, order quantity, delivery distance and unloading arrangement make the difference between two quotes for the same size.",
    sections: [
      {
        heading: "The main price factors",
        list: [
          "Diameter: material, and so price, rises steeply with size. A 1200 mm pipe uses several times the concrete of a 600 mm pipe.",
          "Class (NP2, NP3, NP4): higher classes have thicker walls and more reinforcement, so they cost more for the same diameter.",
          "Joint type: collar-jointed (plain) pipes cost less than socket and spigot pipes with rubber rings.",
          "Quantity: full trailer loads are cheaper per metre than part loads.",
          "Delivery distance: transport is charged on the distance from our Shamirpet plant to your site.",
          "Unloading: hydra-crane unloading at site is quoted separately if you need it.",
          "Cement and steel prices: these move through the year, so quotes are valid for a limited period.",
          "Testing: third-party inspection or extra test certificates for tenders are quoted on request.",
        ],
      },
      {
        heading: "How to get an accurate quote quickly",
        paragraphs: [
          "Send us the diameter, class, joint type, number of pipes or running metres, and the site location (a Google Maps pin on WhatsApp is ideal). With those five details we can quote a delivered price, usually within 24 working hours.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why do two suppliers quote different prices for the same size?",
        a: "Check that both quotes are for the same class, joint type and wall thickness, and whether transport, unloading and GST are included. A cheaper quote is often for a lower class or excludes delivery.",
      },
      {
        q: "Is GST included in hume pipe prices?",
        a: "We show GST separately on the quotation so you can compare prices like for like.",
      },
    ],
    keywords: ["hume pipe price", "hume pipe price per metre", "rcc pipe price list", "hume pipe rate hyderabad", "hume pipe price telangana", "cement pipe price", "600 mm hume pipe price", "np3 hume pipe price", "np4 hume pipe price", "concrete pipe price per foot"],
    updated: "2026-11-10",
  },
  {
    slug: "how-hume-pipes-are-laid-and-jointed",
    title: "How Hume Pipes Are Laid and Jointed",
    description:
      "Step-by-step laying of RCC hume pipes as per IS 783: trench, bedding, lowering, collar and socket joints, and backfilling.",
    answer:
      "Hume pipes are laid on a firm, even bed in a trench, lowered by crane, and jointed either with a concrete collar filled with cement mortar or with a rubber ring in a socket and spigot joint. The trench is then backfilled in thin compacted layers on both sides at the same time, following IS 783 (code of practice for laying concrete pipes).",
    sections: [
      {
        heading: "Step by step",
        list: [
          "Excavate the trench to the drawing level and slope, wide enough to work around the pipe and compact the sides.",
          "Prepare the bed: a compacted layer of sand or granular material, or a concrete cradle where loads are heavy or the ground is soft.",
          "Lower each pipe with a crane or chain pulley. Never drop or roll pipes into the trench.",
          "Start at the downstream (outlet) end. For socket and spigot pipes, point the socket upstream.",
          "Make the joint (see below) and check line and level before laying the next pipe.",
          "Backfill the sides in layers of about 150-200 mm, compacting both sides equally, and hand-fill up to about 300 mm above the top of the pipe before using machines.",
        ],
      },
      {
        heading: "Collar joints",
        paragraphs: [
          "Plain pipes are joined with a separate RCC collar placed centrally over the joint. The gap between collar and pipe is caulked with tarred yarn and filled with stiff cement mortar, usually 1:2. Keep the joint moist while the mortar cures.",
        ],
      },
      {
        heading: "Socket and spigot joints with rubber rings",
        paragraphs: [
          "The rubber ring is fitted on the spigot, lubricated, and the spigot is pushed fully into the socket of the laid pipe with even force. This joint is faster to make, allows slight movement, and seals better, which is why it is preferred for sewers.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which IS code covers laying of hume pipes?",
        a: "IS 783:1985, the code of practice for laying of concrete pipes. The pipes themselves are made to IS 458:2003.",
      },
      {
        q: "Which way should the socket face?",
        a: "Upstream, against the direction of flow, with laying starting from the downstream end.",
      },
    ],
    keywords: ["hume pipe laying", "how to lay hume pipes", "hume pipe jointing", "rcc pipe laying method", "hume pipe bedding", "socket and spigot hume pipe joint", "collar joint hume pipe", "hume pipe installation", "culvert pipe laying"],
    updated: "2026-11-10",
  },
  {
    slug: "np3-vs-np4-hume-pipes-road-culverts",
    title: "NP3 vs NP4 Hume Pipes for Road Culverts",
    description:
      "When to use NP3 and when to use NP4 hume pipes for road culverts, based on IS 458:2003 classes, traffic and earth cover.",
    answer:
      "Use NP4 for culverts under highways, main roads and anywhere heavy lorries cross, and use NP3 for village roads, colony roads and farm crossings with medium traffic. IS 458:2003 describes NP3 as medium-duty and NP4 as heavy-duty pipes for cross drainage and culverts.",
    sections: [
      {
        heading: "What changes between NP3 and NP4",
        paragraphs: [
          "Both are reinforced, non-pressure pipes made by the same spinning process. NP4 has a thicker wall and more steel, so it carries a higher load in the three-edge bearing test. That extra strength is what lets it sit under heavy axle loads or shallow cover without cracking.",
        ],
      },
      {
        heading: "Quick decision guide",
        list: [
          "National or state highway, or a road used by sand, stone or cement lorries: NP4.",
          "Shallow earth cover over the pipe, where wheel loads reach the pipe directly: NP4.",
          "Village, colony or layout road with cars, tractors and occasional lorries, and normal cover: NP3.",
          "Field channels and drains with no vehicles on top: NP2 is usually enough.",
        ],
      },
      {
        heading: "Always follow the drawing",
        paragraphs: [
          "Highway authorities usually specify the class, diameter and earth cushion on the drawing, and many follow IRC guidance that calls for NP4 pipes on highway culverts. If the drawing says NP4, do not substitute NP3 to save cost. If there is no drawing, send us the road type and cover depth and we will advise.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can NP3 pipes be used under a road?",
        a: "Yes, for roads with medium traffic and adequate earth cover. Under highways and heavy lorry routes, use NP4.",
      },
      {
        q: "Is NP4 much more expensive than NP3?",
        a: "It costs more because of the thicker wall and extra steel, but far less than replacing a cracked culvert. Ask us for both prices for your size.",
      },
    ],
    keywords: ["np3 vs np4 hume pipe", "np3 hume pipe", "np4 hume pipe", "np2 np3 np4 difference", "hume pipe class for culvert", "culvert pipe class", "road culvert hume pipe", "is 458 pipe classes", "hume pipe for road crossing"],
    updated: "2026-11-10",
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
