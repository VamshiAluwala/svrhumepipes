export type Location = {
  slug: string;
  city: string;
  district: string;
  /** Defaults to Telangana. */
  state?: string;
  /** Approximate road distance from the plant at Majeedpur, Shamirpet. */
  roadKm: number;
  route: string;
  intro: string;
  /** Who usually buys hume pipes here. */
  buyers: string[];
  uses: { title: string; description: string }[];
  classAdvice: string;
  nearby: string[];
  /** Real projects supplied in this area. Leave empty until confirmed; the section is hidden when empty. */
  projectsSupplied: string[];
};

// Service-area pages for local "hume pipes in <city>" searches. Each one must stay genuinely
// different (route, buyers, uses, towns); near-copies get treated as doorway pages.
export const locations: Location[] = [
  {
    slug: "hyderabad",
    city: "Hyderabad",
    district: "Hyderabad",
    roadKm: 40,
    route: "South on the Rajiv Rahadari (SH-1) through Shamirpet and Alwal, or via the ORR for the west and south of the city",
    intro:
      "Our plant at Majeedpur, Shamirpet is on the northern edge of Hyderabad, so most city sites are a short trailer run away. Orders inside the ORR usually go out the same day they are loaded.",
    buyers: ["GHMC engineering wings", "HMWSSB sewer and water works", "HMDA layout development", "Private builders and gated communities"],
    uses: [
      { title: "Storm-water drains", description: "Replacing old drains and adding new lines in colonies that flood each monsoon, typically 600-1200 mm NP3." },
      { title: "Sewer lines", description: "Trunk and branch sewers for HMWSSB and new layouts, laid in deep trenches that often call for NP4." },
      { title: "Layout road crossings", description: "Small culverts and duct crossings under internal roads in new HMDA layouts and villa projects." },
    ],
    classAdvice: "Inside the city, NP3 covers most storm-water and colony drain work. Choose NP4 for main roads with bus and truck traffic, and for sewers buried deeper than about 3 m.",
    nearby: ["Kompally", "Alwal", "Medchal", "Uppal", "LB Nagar", "Kukatpally", "Gachibowli", "Shamshabad"],
    projectsSupplied: [],
  },
  {
    slug: "secunderabad",
    city: "Secunderabad",
    district: "Hyderabad",
    roadKm: 32,
    route: "Straight down the Rajiv Rahadari via Thumkunta, Hakimpet and Bolarum",
    intro:
      "Secunderabad is the closest large town to our Shamirpet plant, reached directly down the Rajiv Rahadari without entering central Hyderabad traffic. Contractors here often collect small quantities with their own vehicles.",
    buyers: ["Secunderabad Cantonment Board works", "Defence and railway contractors", "Builders in Bowenpally, Kompally and Alwal"],
    uses: [
      { title: "Cantonment drainage", description: "Road-side drains and nala crossings in cantonment areas, mostly 450-900 mm." },
      { title: "Railway-area crossings", description: "Pipes for drainage under approach roads and service areas near railway land." },
      { title: "Cable-duct crossings", description: "Smaller diameters used as protective ducts for HT and telecom cables under roads." },
    ],
    classAdvice: "Cantonment and colony roads usually take NP3. Crossings under heavily used roads or railway service roads are normally specified as NP4; follow the drawing from the authority.",
    nearby: ["Bolarum", "Trimulgherry", "Bowenpally", "Kompally", "Malkajgiri", "Hakimpet"],
    projectsSupplied: [],
  },
  {
    slug: "warangal",
    city: "Warangal",
    district: "Warangal",
    roadKm: 145,
    route: "Via the ORR and NH-163 through Bhongir and Jangaon",
    intro:
      "Warangal is about 145 km from our plant along NH-163, a straightforward day trip for a loaded trailer. We deliver to Warangal, Hanumakonda and Kazipet, and to rural sites across both districts.",
    buyers: ["Greater Warangal Municipal Corporation (GWMC)", "Irrigation and Panchayat Raj engineers", "Road contractors on NH-163 and state highways"],
    uses: [
      { title: "City drainage", description: "Storm-water lines for GWMC divisions and new layouts around Hanumakonda and Kazipet." },
      { title: "Tank and canal works", description: "Outlets and crossings for the tanks and minor irrigation channels common around Warangal." },
      { title: "Highway culverts", description: "Cross-drainage under NH-163 and state roads leading into the city." },
    ],
    classAdvice: "Highway and state road culverts around Warangal are usually NP4. Irrigation outlets and village drains are mostly NP3, and NP2 is enough for field channels with no traffic on top.",
    nearby: ["Hanumakonda", "Kazipet", "Jangaon", "Narsampet", "Parkal", "Wardhannapet"],
    projectsSupplied: [],
  },
  {
    slug: "karimnagar",
    city: "Karimnagar",
    district: "Karimnagar",
    roadKm: 125,
    route: "North on the Rajiv Rahadari (SH-1) through Gajwel and Siddipet, the same highway our plant sits on",
    intro:
      "Karimnagar is on the same Rajiv Rahadari as our plant, about 125 km straight up the highway through Siddipet. That makes it one of the easiest district deliveries we do.",
    buyers: ["Karimnagar Municipal Corporation", "Irrigation contractors in the Kaleshwaram and SRSP command areas", "R&B and Panchayat Raj road works"],
    uses: [
      { title: "Canal and distributary crossings", description: "Pipes under farm roads where they cross canals and distributaries in the irrigated command area." },
      { title: "Smart-city drainage", description: "Storm-water and sewer lines in Karimnagar town and its new layouts." },
      { title: "Rural road culverts", description: "Single and double row culverts on village roads, usually 600-1200 mm." },
    ],
    classAdvice: "Canal crossings that carry tractors and lorries are normally NP3 or NP4 depending on cover depth. Town storm-water lines are usually NP3.",
    nearby: ["Siddipet", "Huzurabad", "Jammikunta", "Peddapalli", "Sircilla", "Gajwel"],
    projectsSupplied: [],
  },
  {
    slug: "nizamabad",
    city: "Nizamabad",
    district: "Nizamabad",
    roadKm: 175,
    route: "West to Medchal, then north on NH-44 through Kamareddy",
    intro:
      "Nizamabad is about 175 km from our plant on NH-44, the main Hyderabad-Nagpur highway. Pipes leave on our trailers with batch test certificates, which tender inspectors in the district usually ask for.",
    buyers: ["Nizamabad Municipal Corporation", "SRSP and irrigation division contractors", "NH-44 and state highway contractors"],
    uses: [
      { title: "Agricultural drainage", description: "Field drains and crossings in the paddy and turmeric belt around Armoor and Bodhan." },
      { title: "Municipal works", description: "Storm-water drains and road crossings inside Nizamabad town." },
      { title: "NH-44 service roads", description: "Cross-drainage under service roads and approaches along the highway corridor." },
    ],
    classAdvice: "Field drains with no traffic can use NP2. Village road crossings are usually NP3, and anything under NH-44 or its service roads is normally NP4.",
    nearby: ["Kamareddy", "Armoor", "Bodhan", "Banswada", "Yellareddy", "Dichpally"],
    projectsSupplied: [],
  },
  {
    slug: "khammam",
    city: "Khammam",
    district: "Khammam",
    roadKm: 210,
    route: "Via the ORR and NH-65 to Suryapet, then east to Khammam",
    intro:
      "Khammam is our longest regular Telangana run at about 210 km, so we plan full trailer loads and confirm the unloading point before dispatch. Send the site location on WhatsApp and we will quote a delivered price.",
    buyers: ["Khammam Municipal Corporation", "Irrigation contractors on Sitarama and Nagarjuna Sagar canal works", "R&B road contractors"],
    uses: [
      { title: "Irrigation canals", description: "Crossings and outlets on the canal network fed from Nagarjuna Sagar and the Sitarama lift scheme." },
      { title: "PWD road works", description: "Culverts on district roads towards Kothagudem, Madhira and Sathupalli." },
      { title: "Town drainage", description: "Storm-water lines in Khammam town and its expanding layouts." },
    ],
    classAdvice: "For long hauls, ordering the right class first time matters. Canal crossings under farm traffic are usually NP3, and district road culverts with lorry traffic are NP4.",
    nearby: ["Kothagudem", "Madhira", "Sathupalli", "Wyra", "Yellandu", "Suryapet"],
    projectsSupplied: [],
  },
  {
    slug: "sangareddy",
    city: "Sangareddy",
    district: "Sangareddy",
    roadKm: 85,
    route: "West on the ORR to Patancheru, then NH-65 to Sangareddy",
    intro:
      "Sangareddy and the Patancheru industrial belt are about 85 km from our plant, almost all of it on the ORR. Industrial buyers here often need large diameters and a fixed delivery slot at the factory gate.",
    buyers: ["Factories in Patancheru, Pashamylaram and Bollaram industrial areas", "TSIIC industrial park developers", "Sangareddy municipality and R&B"],
    uses: [
      { title: "Industrial storm-water", description: "Large-diameter storm drains around factory sheds and paved yards, often 900-1500 mm." },
      { title: "Effluent and cooling lines", description: "Gravity lines carrying treated effluent or cooling water inside industrial plots." },
      { title: "NH-65 crossings", description: "Culverts and drains along the Mumbai highway corridor through the district." },
    ],
    classAdvice: "Factory yards with heavy trucks and forklifts usually need NP4. Drains under footpaths or landscaped areas can use NP3.",
    nearby: ["Patancheru", "Pashamylaram", "Bollaram", "Isnapur", "Zaheerabad", "Sadasivpet"],
    projectsSupplied: [],
  },
  {
    slug: "mahbubnagar",
    city: "Mahbubnagar",
    district: "Mahbubnagar",
    roadKm: 140,
    route: "South on the ORR to Shamshabad, then NH-44 through Jadcherla",
    intro:
      "Mahbubnagar (Palamuru) is about 140 km from our plant via the ORR and NH-44. Much of the demand here comes from irrigation and rural road work in a dry district where culverts must handle sudden monsoon flows.",
    buyers: ["Irrigation contractors on Palamuru-Rangareddy and Koilsagar works", "Mahbubnagar municipality", "Panchayat Raj rural road engineers"],
    uses: [
      { title: "Lift irrigation works", description: "Pipes for crossings and outlets on the canals and distributaries of the lift schemes." },
      { title: "Rural road culverts", description: "Culverts on village roads that cross seasonal streams, often in double rows." },
      { title: "Town drainage", description: "Storm-water lines in Mahbubnagar and Jadcherla towns." },
    ],
    classAdvice: "Village road culverts are mostly NP3. Crossings under NH-44 or roads used by sand and stone lorries should be NP4.",
    nearby: ["Jadcherla", "Shadnagar", "Devarakadra", "Nagarkurnool", "Wanaparthy", "Narayanpet"],
    projectsSupplied: [],
  },
  {
    slug: "vijayawada",
    city: "Vijayawada",
    district: "NTR",
    state: "Andhra Pradesh",
    roadKm: 310,
    route: "Via the ORR and NH-65 through Suryapet and Kodad",
    intro:
      "Vijayawada is about 310 km from our plant, straight down NH-65, so we send full trailer loads and confirm the unloading point and crane before dispatch. Supplies into Andhra Pradesh are billed with IGST; send the site location on WhatsApp for a delivered price.",
    buyers: ["Vijayawada Municipal Corporation works", "Irrigation contractors on Krishna delta canals", "NH and R&B road contractors", "Builders and layout developers around the city"],
    uses: [
      { title: "Canal crossings", description: "Culverts and outlets on the Krishna delta canal network around the city." },
      { title: "Highway culverts", description: "Cross drainage on NH-65 and NH-16 widening and service roads." },
      { title: "City storm drains", description: "Storm-water lines in low-lying colonies that flood in the monsoon." },
    ],
    classAdvice: "For a long haul, order the right class first time. Highway and lorry-route culverts are NP4; colony drains and canal crossings under farm traffic are usually NP3.",
    nearby: ["Ibrahimpatnam", "Gannavaram", "Nandigama", "Jaggayyapeta", "Kondapalli", "Machilipatnam"],
    projectsSupplied: [],
  },
  {
    slug: "guntur",
    city: "Guntur",
    district: "Guntur",
    state: "Andhra Pradesh",
    roadKm: 340,
    route: "Via the ORR and NH-65 to Vijayawada, then NH-16 to Guntur",
    intro:
      "Guntur and the Amaravati capital region are about 340 km from our plant via Vijayawada. Orders here are planned as full trailer loads, billed with IGST, with the unloading point and crane confirmed before the truck leaves.",
    buyers: ["Amaravati capital region (APCRDA) contractors", "Guntur Municipal Corporation works", "Irrigation contractors on Krishna Western Delta canals", "R&B and Panchayat Raj road contractors"],
    uses: [
      { title: "Capital region infrastructure", description: "Storm-water drains and road crossings in new trunk roads and layouts around Amaravati." },
      { title: "Delta irrigation", description: "Crossings and outlets on canals and drains of the Krishna Western Delta." },
      { title: "Rural road culverts", description: "Culverts on district and village roads across the farm belt." },
    ],
    classAdvice: "Trunk roads and anywhere construction lorries run need NP4. Village roads, field drains and canal crossings with farm traffic are normally NP3 or NP2.",
    nearby: ["Amaravati", "Mangalagiri", "Tadepalli", "Tenali", "Narasaraopet", "Sattenapalli"],
    projectsSupplied: [],
  },
];

export const getLocation = (slug: string) =>
  locations.find((l) => l.slug === slug);
