export const siteConfig = {
  name: "Kamal Automobile Workshop",
  legalName: "Kamal Automobile Workshop",
  shortName: "Kamal Automobile",
  tagline: "Jharkhand's Trusted Car Service & Repair Garage",
  description:
    "Kamal Automobile Workshop is a trusted car repair and service garage in Ranchi, Jharkhand, offering genuine spare parts, skilled mechanics, and transparent pricing for all major car brands.",
  url: "https://automobile-web-three.vercel.app",
  founded: 1995,
  yearsOfExperience: 30,
  owner: {
    name: "Mr. Kamal",
    title: "Founder & Chief Mechanic",
    bio: "With over 30 years of hands-on experience repairing and maintaining cars in Ranchi, Mr. Kamal built this workshop on a simple promise: honest diagnosis, fair pricing, and work he'd trust with his own family's car.",
  },
  phoneDisplay: "+91 82527 10746",
  phoneE164: "+918252710746",
  whatsappNumber: "916207527436",
  address: {
    line1: "Booty Road, beside Bharat Petrol Pump",
    line2: "Krishna Pura, Ohdar Village, Dumardaga",
    city: "Ranchi",
    state: "Jharkhand",
    postalCode: "834012",
    country: "IN",
  },
  geo: {
    latitude: 23.4071289,
    longitude: 85.3975933,
  },
  mapsEmbedSrc:
    "https://www.google.com/maps?q=Kamal+Automobile+Workshop,+Booty+Road,+Ranchi,+Jharkhand&z=16&output=embed",
  mapsDirectionsUrl:
    "https://www.google.com/maps/place/Kamal+Automobile+Workshop/@23.4071289,85.3975933,17z",
  hours: [
    { day: "Monday – Saturday", time: "9:00 AM – 8:00 PM" },
    { day: "Sunday", time: "10:00 AM – 4:00 PM" },
  ],
  hoursSchema: [
    {
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "20:00",
    },
    {
      dayOfWeek: ["Sunday"],
      opens: "10:00",
      closes: "16:00",
    },
  ],
  emergencyNote: "24x7 emergency breakdown assistance across Ranchi",
  social: {
    facebook: "https://www.facebook.com/kamalautomobileworkshop",
    instagram: "https://www.instagram.com/kamalautomobileworkshop",
    youtube: "https://www.youtube.com/@kamalautomobileworkshop",
  },
} as const;

export const serviceAreas = [
  "Ranchi",
  "Jamshedpur",
  "Dhanbad",
  "Bokaro",
  "Hazaribagh",
  "Deoghar",
  "Ramgarh",
  "Giridih",
  "Dumka",
  "Chaibasa",
] as const;

export type ServiceArea = (typeof serviceAreas)[number];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;

export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  icon: string;
  bullets: string[];
};

export const services: Service[] = [
  {
    slug: "general-car-service",
    title: "General Car Service",
    shortDescription:
      "Complete periodic maintenance to keep your car running smoothly on Ranchi's roads and highways.",
    longDescription:
      "Our general car service covers a full multi-point inspection, fluid top-ups, filter checks, and a detailed health report, so small issues never turn into expensive repairs. Whether you're preparing for a highway drive from Ranchi to Jamshedpur or simply due for your scheduled service, our mechanics follow manufacturer-recommended checklists for every brand.",
    icon: "Wrench",
    bullets: [
      "Multi-point vehicle inspection",
      "Engine oil & filter replacement",
      "Brake, suspension & fluid checks",
      "Free post-service road test",
    ],
  },
  {
    slug: "engine-repair",
    title: "Engine Repair",
    shortDescription:
      "Accurate diagnosis and expert repair for engine noise, overheating, and performance issues.",
    longDescription:
      "From unusual engine noise to loss of power and overheating, our experienced mechanics use computerised diagnostic tools to pinpoint the exact issue before recommending any repair. We work on petrol, diesel, and CNG engines across all major brands with genuine or OEM-equivalent parts.",
    icon: "Cog",
    bullets: [
      "Computerised engine diagnostics",
      "Timing belt & gasket replacement",
      "Cooling system repair",
      "Performance & fuel-efficiency tuning",
    ],
  },
  {
    slug: "brake-clutch-repair",
    title: "Brake & Clutch Repair",
    shortDescription:
      "Safety-first brake pad, disc, and clutch repair with genuine parts and precise calibration.",
    longDescription:
      "Spongy brakes or a slipping clutch can put your family at risk. Our team inspects pads, discs, drums, and clutch assemblies, replacing worn components with genuine parts and calibrating everything for a firm, responsive pedal feel before your car leaves our workshop.",
    icon: "Disc3",
    bullets: [
      "Brake pad & disc replacement",
      "Clutch plate & pressure plate service",
      "Brake fluid flush & bleeding",
      "Handbrake adjustment",
    ],
  },
  {
    slug: "ac-service-gas-refill",
    title: "AC Service & Gas Refill",
    shortDescription:
      "Restore ice-cold cabin cooling with a full AC service, leak check, and gas top-up.",
    longDescription:
      "Jharkhand summers demand a reliable car AC. We check for gas leaks, clean the condenser and cabin filter, and refill refrigerant to the correct pressure so your air conditioning blows cold within minutes, every time.",
    icon: "Snowflake",
    bullets: [
      "AC gas leak detection",
      "Compressor & condenser check",
      "Cabin filter cleaning/replacement",
      "Cooling performance test",
    ],
  },
  {
    slug: "battery-replacement",
    title: "Battery Replacement",
    shortDescription:
      "Free battery health checks and same-day replacement with trusted brands.",
    longDescription:
      "A weak battery is one of the most common causes of a breakdown. We test your battery's charge and load capacity for free, and if a replacement is needed, we stock trusted battery brands with proper warranty and doorstep fitting on request.",
    icon: "BatteryCharging",
    bullets: [
      "Free battery load testing",
      "Same-day replacement",
      "Terminal cleaning & corrosion check",
      "Jump-start & doorstep support",
    ],
  },
  {
    slug: "oil-change",
    title: "Oil Change",
    shortDescription:
      "Quick, mess-free engine oil and filter change using the right grade for your car.",
    longDescription:
      "Using the correct engine oil grade extends your engine's life and improves mileage. Our quick-service bay handles oil and filter changes in under 30 minutes, along with a complimentary check of coolant, brake, and washer fluid levels.",
    icon: "Droplets",
    bullets: [
      "Genuine & synthetic oil options",
      "Oil filter replacement",
      "Fluid level top-up",
      "Digital service reminder",
    ],
  },
  {
    slug: "electrical-suspension-repair",
    title: "Electrical & Suspension Repair",
    shortDescription:
      "From wiring faults to a bumpy ride, we fix electrical and suspension issues at the root.",
    longDescription:
      "Flickering dashboard lights, a dead central lock, or a suspension that clunks over Ranchi's potholes — our technicians diagnose wiring, sensors, shock absorbers, and suspension bushes with precision equipment and fix the actual cause, not just the symptom.",
    icon: "Zap",
    bullets: [
      "Wiring & sensor diagnostics",
      "Shock absorber & strut replacement",
      "Wheel alignment & balancing",
      "Battery, alternator & starter checks",
    ],
  },
  {
    slug: "car-denting-painting",
    title: "Car Denting & Painting",
    shortDescription:
      "Dent-free panel work and showroom-finish painting using computerised colour matching.",
    longDescription:
      "Whether it's a minor scrape or full-body repainting after an accident, our denting and painting bay uses computerised colour matching and a dust-free booth to restore your car's finish to a showroom-quality shine.",
    icon: "SprayCan",
    bullets: [
      "Dent removal & panel beating",
      "Computerised colour matching",
      "Dust-free paint booth",
      "Insurance claim assistance",
    ],
  },
  {
    slug: "emergency-breakdown-service",
    title: "Emergency Breakdown Service",
    shortDescription:
      "24x7 roadside assistance and towing across Ranchi when you need it most.",
    longDescription:
      "Breakdowns don't wait for business hours. Our emergency response team is available around the clock for jump-starts, minor roadside repairs, fuel delivery, and towing to our workshop, so you're never stranded for long.",
    icon: "Siren",
    bullets: [
      "24x7 helpline",
      "On-road minor repairs",
      "Towing & recovery",
      "Rapid response within city limits",
    ],
  },
];

export type WhyChooseUsItem = {
  title: string;
  description: string;
  icon: string;
};

export const whyChooseUs: WhyChooseUsItem[] = [
  {
    title: "Experienced Mechanics",
    description:
      "A team of certified, factory-trained mechanics with years of hands-on experience across every major car brand.",
    icon: "UserCheck",
  },
  {
    title: "Affordable Pricing",
    description:
      "Honest, competitive rates with no hidden charges — quality car service that fits your budget.",
    icon: "IndianRupee",
  },
  {
    title: "Genuine Spare Parts",
    description:
      "We use only genuine or OEM-approved parts, backed by warranty, for lasting performance and safety.",
    icon: "ShieldCheck",
  },
  {
    title: "Quick Service",
    description:
      "Efficient workflows and a well-stocked parts inventory mean less waiting and faster turnaround.",
    icon: "Timer",
  },
  {
    title: "Latest Diagnostic Equipment",
    description:
      "Computerised diagnostic tools help us find the real problem fast, instead of guesswork repairs.",
    icon: "Gauge",
  },
  {
    title: "Transparent Pricing",
    description:
      "A detailed estimate before we start work, so you always know what you're paying for and why.",
    icon: "FileCheck2",
  },
  {
    title: "Emergency Support",
    description:
      "Round-the-clock breakdown assistance across Ranchi, because car trouble never sticks to a schedule.",
    icon: "Siren",
  },
];

export const brands = [
  "Maruti Suzuki",
  "Hyundai",
  "Tata Motors",
  "Mahindra",
  "Honda",
  "Toyota",
  "Kia",
  "MG",
  "Renault",
  "Nissan",
];

export type Testimonial = {
  name: string;
  location: string;
  rating: number;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Rahul Verma",
    location: "Ranchi",
    rating: 5,
    quote:
      "Honest pricing and genuine parts — exactly what I look for in a car garage. My Swift runs like new after their general service.",
  },
  {
    name: "Priya Singh",
    location: "Jamshedpur",
    rating: 5,
    quote:
      "I was travelling through Ranchi when my AC stopped cooling. They fixed the gas leak within an hour. Highly recommend for anyone passing through.",
  },
  {
    name: "Manoj Kumar",
    location: "Dhanbad",
    rating: 5,
    quote:
      "Best car mechanic in Ranchi for engine issues. They diagnosed a problem two other garages couldn't find, and the price was fair.",
  },
  {
    name: "Anjali Mahato",
    location: "Bokaro",
    rating: 4,
    quote:
      "Clean workshop, polite staff, and they explain every repair before doing it. My go-to garage whenever I'm in Ranchi.",
  },
  {
    name: "Sanjay Oraon",
    location: "Ramgarh",
    rating: 5,
    quote:
      "Called their emergency number after a breakdown on the highway. The team reached quickly and towed my car safely. Truly reliable.",
  },
  {
    name: "Neha Kujur",
    location: "Hazaribagh",
    rating: 5,
    quote:
      "Got my car's denting and painting done here after a minor accident. The finish looks brand new — you can't even tell there was damage.",
  },
];

export type FaqItem = { question: string; answer: string };

export const faqs: FaqItem[] = [
  {
    question: "Which is the best car garage in Ranchi for general service?",
    answer:
      "Kamal Automobile Workshop is a trusted car garage in Ranchi offering complete general service, engine repair, and periodic maintenance for all major brands, with transparent pricing and genuine spare parts.",
  },
  {
    question: "Do you provide car repair services for customers outside Ranchi?",
    answer:
      "Yes. While our workshop is located in Ranchi, we regularly service customers travelling from Jamshedpur, Dhanbad, Bokaro, Hazaribagh, Deoghar, Ramgarh, Giridih, Dumka, and Chaibasa. Call ahead to book a slot that fits your travel schedule.",
  },
  {
    question: "How often should I service my car?",
    answer:
      "Most manufacturers recommend a general service every 5,000–10,000 km or every 6 months, whichever comes first. Cars driven frequently on Jharkhand's highways or in dusty conditions may benefit from more frequent checks.",
  },
  {
    question: "Do you use genuine spare parts?",
    answer:
      "Yes, we use genuine or OEM-approved spare parts for every repair, and we're happy to show you the parts before fitting them so you know exactly what you're paying for.",
  },
  {
    question: "What should I do if my car breaks down on the highway?",
    answer:
      "Call our 24x7 emergency breakdown number immediately. We provide on-road minor repairs, jump-starts, fuel delivery, and towing to our Ranchi workshop for customers stranded in and around the city.",
  },
  {
    question: "How much does a car AC gas refill cost?",
    answer:
      "AC gas refill pricing depends on your car's refrigerant type and whether a leak repair is needed. We always inspect for leaks first and give you a clear, upfront estimate before starting any work.",
  },
  {
    question: "Can I get a free inspection before committing to a repair?",
    answer:
      "Yes, we offer a free initial inspection and diagnostic check for most issues, so you can make an informed decision before approving any repair work.",
  },
  {
    question: "Do you service both petrol and diesel cars?",
    answer:
      "Yes, our mechanics are experienced with petrol, diesel, and CNG vehicles across brands like Maruti Suzuki, Hyundai, Tata, Mahindra, Honda, Toyota, Kia, MG, Renault, and Nissan.",
  },
  {
    question: "How long does a typical car service take?",
    answer:
      "A general service usually takes 3–5 hours, while quick services like an oil change or battery replacement can be done in under an hour. We'll give you an accurate time estimate when you book.",
  },
  {
    question: "Do you offer pickup and drop-off for car servicing?",
    answer:
      "Yes, we offer pickup and drop-off for customers within Ranchi city limits. Mention this when booking your appointment and we'll coordinate a convenient time.",
  },
];

export type GalleryItem = {
  id: string;
  title: string;
  category: string;
};

export const galleryItems: GalleryItem[] = [
  { id: "service-bay", title: "Main Service Bay", category: "Workshop" },
  { id: "engine-diagnostics", title: "Engine Diagnostics", category: "Engine" },
  { id: "brake-service", title: "Brake & Clutch Station", category: "Brakes" },
  { id: "ac-service", title: "AC Service Station", category: "AC" },
  { id: "battery-check", title: "Battery Testing Corner", category: "Electrical" },
  { id: "oil-change-bay", title: "Quick Oil Change Bay", category: "Maintenance" },
  { id: "paint-booth", title: "Dust-Free Paint Booth", category: "Denting & Painting" },
  { id: "denting-section", title: "Denting & Panel Repair", category: "Denting & Painting" },
  { id: "wheel-alignment", title: "Wheel Alignment Bay", category: "Suspension" },
  { id: "tools-flatlay", title: "Precision Tools & Equipment", category: "Workshop" },
  { id: "customer-lounge", title: "Customer Waiting Lounge", category: "Facility" },
  { id: "breakdown-van", title: "Emergency Breakdown Van", category: "Emergency" },
];
