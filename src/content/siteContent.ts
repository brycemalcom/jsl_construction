// ============================================
// JSL Construction Services - Site Content
// All copy and data lives here for easy updates
// ============================================

export const SITE = {
  name: "JSL Construction Services",
  tagline: "Leaders in Residential, Commercial & Industrial Construction",
  phone: "(714) 341-9100",
  fax: "(800) 992-7045",
  email: "info@jslconstruction.co",
  addressLines: [
    "950 North Tustin Avenue | Suite 122",
    "Anaheim, CA 92807",
  ],
  license: "CA Lic# 961159",
  hours: "Mon - Fri: 8:00 AM - 5:00 PM",
  socials: {
    facebook: "https://www.facebook.com/JSLConstructionOrange",
    yelp: "https://www.yelp.com/biz/jsl-construction-anaheim-2",
    instagram: "https://www.instagram.com/jslconstruction_/",
    youtube: "https://www.youtube.com/@JSLConstruction-t6t",
  },
};

export const STATES_SERVED = [
  "Arizona",
  "California", 
  "Colorado",
  "Nevada",
  "Texas",
  "Utah",
];

export const HERO = {
  headline: "LEADERS IN RESIDENTIAL, COMMERCIAL & INDUSTRIAL CONSTRUCTION",
  subheadline: "Building excellence since 1994. Your trusted general contractor for projects of any size.",
  ctaPrimary: {
    text: "Schedule Your FREE Estimate",
    href: "/contact",
  },
  ctaSecondary: {
    text: "View Projects",
    href: "/projects",
  },
};

export const ABOUT = {
  introParagraphs: [
    "JSL Construction is an independent general contracting firm that not only delivers impeccable results but prioritizes its clients. Known for our attention to detail and bedside manner we strive achieve as low of a stress level as possible while building your project.",
    "Proudly serving multiple states we are licensed in and no project is to large or to small for our team!",
    "Jason Scott Lopez is the sole owner and founder of JSL Construction and its many entities. Mr. Lopez started out as an apprentice painter during his teenage years. He then grew into operations and management. This led to transition into his own painting license in the state of California. Over the years JSL Construction has grown from a painting company to a fully interactive construction conglomeration who's multiple divisions build residential, commercial and industrial projects.",
  ],
  bullets: [
    "JSL is a Federal Certified Minority Contractor",
    "JSL has been serving the local communities for over 32 years",
    "JSL is licensed and performs work in Arizona, California, Colorado, Nevada, Utah, and Texas",
    "JSL carries full Commercial General Liability Insurance",
    "JSL carries complete workmen's compensation for its employees",
    "JSL is a family-owned business that specializes in relationships and focuses on service",
    "JSL is a nationally certified contractor with Home Depot and Andersen Window Company and holds many other certificates and credentials",
    "JSL supports the community by supporting the Veterans Association and local charities",
    "JSL provides personalized red-carpet service to each of its customers",
    "JSL provides for its employees",
  ],
  stressBlock: {
    title: "WE KNOW JUST HOW STRESSFUL A NEW PROJECT CAN BE.",
    body: "Overseeing a development can take a real toll on somebody, especially if they don't have the right general contracting team by their side. It takes a lot of hard work, long hours and a particular care to details in order to accomplish and follow through on a vision. Although working on improving your home or business is exciting, we understand that success relies mainly on hiring the right crew for the job!",
  },
  missionBlock: {
    title: "MISSION",
    body: "Our number one priority has always been customer service. Our mission is to deliver quality services at hard to beat competitive prices. We know how challenging taking on a project can be! That is why JSL Construction strives to not only achieve your goals but also exceed your expectations as well. Thanks to our work ethic, and loyal following throughout the many years we've been in business, we've earned ourselves a great reputation! Known for having an accomplished team who deliver exceptional results; our skillset and highly efficient crew, paired with our affordable rates are hard to beat. All of our employees are hard workers who will take your project to heart. JSL Construction always goes out of our way and above and beyond what is required. Our goal is to be resourceful, reliable, informative and professional at all times, while providing you with impeccable results.",
  },
};

export const STATS = [
  { label: "Year Established", value: "1994" },
  { label: "Projects Completed", value: "1,000+" },
  { label: "Years of Experience", value: "32+" },
  { label: "States Licensed", value: "6" },
];

export const SERVICES = {
  residential: {
    title: "Residential Projects",
    description: "From room additions, to kitchen and bath upgrades, to flooring and paint, to solar energy and more, we have complete solutions for every residential project.",
    href: "/projects/residential",
    icon: "home",
  },
  commercial: {
    title: "Commercial Projects",
    description: "Office upgrades, apartment building renovations and shopping center face lifts are a start, and we have them covered with complete, start-to-finish project solutions.",
    href: "/projects/commercial",
    icon: "building",
  },
  industrial: {
    title: "Industrial Projects",
    description: "Warehouses, factory buildings, storage facilities and more are only a phone call away with our experienced professional team, and their ability to handle even the largest of projects from inception to completion.",
    href: "/projects/industrial",
    icon: "factory",
  },
};

export const FINANCE = {
  pageTitle: "Financing Options",
  pageDescription: "We've partnered with trusted lenders to make your project affordable. Explore our financing options below.",
  usBank: {
    title: "US Bank Consumer Loan",
    bullets: [
      "Financing from $300 to $25,000",
      "Pre-approval available",
      "Competitive APR rates",
      "Unsecured - no collateral required",
      "Easy application process",
      "Flexible payment terms",
    ],
    applyUrl: "https://usbank.com/apply", // Replace with actual URL
  },
  lend: {
    title: "Lend Home Improvements",
    bullets: [
      "Up to 20-year terms for roofs, windows, siding & doors",
      "Approvals in seconds",
      "No origination or closing fees",
      "Unsecured financing",
      "No prepayment penalties",
      "Soft credit pull until funding",
      "First payment 2 months after project completion",
    ],
    applyUrl: "https://lendhomeimprovements.com/apply", // Replace with actual URL
  },
  disclosure: "Financing options are subject to credit approval. Terms and conditions apply. JSL Construction Services is not a lender and does not make credit decisions. Please contact the respective financing partner for complete terms, conditions, and disclosures. APR, loan amounts, and terms vary based on creditworthiness and other factors.",
};

export const PROJECTS = {
  residentialCategories: [
    {
      name: "Custom Bathroom",
      slug: "custom-bathroom",
      coverImage: "/projects/residential/custom-bathroom/1.jpg",
      galleryImages: [
        "/projects/residential/custom-bathroom/1.jpg",
        "/projects/residential/custom-bathroom/2.jpg",
        "/projects/residential/custom-bathroom/3.jpg",
        "/projects/residential/custom-bathroom/4.jpg",
        "/projects/residential/custom-bathroom/5.jpg",
        "/projects/residential/custom-bathroom/6.jpg",
        "/projects/residential/custom-bathroom/7.jpg",
        "/projects/residential/custom-bathroom/8.jpg",
        "/projects/residential/custom-bathroom/9.jpg",
        "/projects/residential/custom-bathroom/10.jpg",
        "/projects/residential/custom-bathroom/11.jpg",
        "/projects/residential/custom-bathroom/12.jpg",
      ],
    },
    {
      name: "Custom Kitchen",
      slug: "custom-kitchen", 
      coverImage: "/projects/residential/custom-kitchen/1.jpg",
      galleryImages: [
        "/projects/residential/custom-kitchen/1.jpg",
        "/projects/residential/custom-kitchen/2.jpg",
        "/projects/residential/custom-kitchen/3.jpg",
        "/projects/residential/custom-kitchen/4.jpg",
        "/projects/residential/custom-kitchen/5.jpg",
        "/projects/residential/custom-kitchen/6.jpg",
        "/projects/residential/custom-kitchen/7.jpg",
        "/projects/residential/custom-kitchen/8.jpg",
        "/projects/residential/custom-kitchen/9.jpg",
        "/projects/residential/custom-kitchen/10.jpg",
        "/projects/residential/custom-kitchen/11.jpg",
        "/projects/residential/custom-kitchen/12.jpg",
        "/projects/residential/custom-kitchen/13.jpg",
        "/projects/residential/custom-kitchen/14.jpg",
        "/projects/residential/custom-kitchen/15.jpg",
        "/projects/residential/custom-kitchen/16.jpg",
        "/projects/residential/custom-kitchen/17.jpg",
        "/projects/residential/custom-kitchen/18.webp",
        "/projects/residential/custom-kitchen/19.jpg",
        "/projects/residential/custom-kitchen/20.jpg",
        "/projects/residential/custom-kitchen/21.jpg",
        "/projects/residential/custom-kitchen/22.jpg",
        "/projects/residential/custom-kitchen/23.png",
        "/projects/residential/custom-kitchen/24.jpg",
        "/projects/residential/custom-kitchen/25.jpg",
        "/projects/residential/custom-kitchen/26.jpeg",
        "/projects/residential/custom-kitchen/27.jpg",
        "/projects/residential/custom-kitchen/28.jpeg",
        "/projects/residential/custom-kitchen/29.webp",
        "/projects/residential/custom-kitchen/30.jpg",
        "/projects/residential/custom-kitchen/31.webp",
        "/projects/residential/custom-kitchen/32.jpg",
        "/projects/residential/custom-kitchen/33.jpg",
        "/projects/residential/custom-kitchen/34.jpg",
        "/projects/residential/custom-kitchen/35.jpg",
        "/projects/residential/custom-kitchen/36.jpg",
        "/projects/residential/custom-kitchen/37.jpg",
        "/projects/residential/custom-kitchen/38.jpg",
        "/projects/residential/custom-kitchen/39.jpg",
      ],
    },
    {
      name: "Replacement Window",
      slug: "replacement-window",
      coverImage: "/projects/residential/replacement-window/1.jpg",
      galleryImages: [
        "/projects/residential/replacement-window/1.jpg",
        "/projects/residential/replacement-window/2.jpg",
        "/projects/residential/replacement-window/3.jpg",
        "/projects/residential/replacement-window/4.jpg",
        "/projects/residential/replacement-window/5.jpg",
        "/projects/residential/replacement-window/6.jpg",
        "/projects/residential/replacement-window/7.jpg",
        "/projects/residential/replacement-window/8.jpg",
      ],
    },
    {
      name: "Outdoor Kitchen",
      slug: "outdoor-kitchen",
      coverImage: "/projects/residential/outdoor-kitchen/1.jpg",
      galleryImages: [
        "/projects/residential/outdoor-kitchen/1.jpg",
        "/projects/residential/outdoor-kitchen/2.jpg",
        "/projects/residential/outdoor-kitchen/3.jpg",
        "/projects/residential/outdoor-kitchen/4.jpg",
        "/projects/residential/outdoor-kitchen/5.jpg",
        "/projects/residential/outdoor-kitchen/6.jpg",
        "/projects/residential/outdoor-kitchen/7.jpg",
        "/projects/residential/outdoor-kitchen/8.jpg",
      ],
    },
    {
      name: "Pool",
      slug: "pool",
      coverImage: "/projects/residential/pool/1.jpg",
      galleryImages: [
        "/projects/residential/pool/1.jpg",
        "/projects/residential/pool/2.jpg",
        "/projects/residential/pool/3.jpg",
        "/projects/residential/pool/4.jpg",
        "/projects/residential/pool/5.jpg",
        "/projects/residential/pool/6.jpg",
        "/projects/residential/pool/7.jpg",
      ],
    },
    {
      name: "Roofing",
      slug: "roofing",
      coverImage: "/projects/residential/roofing/1.jpg",
      galleryImages: [
        "/projects/residential/roofing/1.jpg",
        "/projects/residential/roofing/2.jpg",
        "/projects/residential/roofing/3.jpg",
        "/projects/residential/roofing/4.jpg",
        "/projects/residential/roofing/5.jpg",
        "/projects/residential/roofing/6.jpg",
        "/projects/residential/roofing/7.jpg",
        "/projects/residential/roofing/8.jpg",
      ],
    },
    {
      name: "Accessory Dwelling Unit",
      slug: "adu",
      coverImage: "/projects/residential/adu/1.jpg",
      galleryImages: [
        "/projects/residential/adu/1.jpg",
        "/projects/residential/adu/2.jpg",
        "/projects/residential/adu/3.jpg",
        "/projects/residential/adu/4.jpg",
        "/projects/residential/adu/5.jpg",
        "/projects/residential/adu/6.jpg",
      ],
    },
    {
      name: "Room Addition",
      slug: "room-addition",
      coverImage: "/projects/residential/room-addition/1.jpg",
      galleryImages: [
        "/projects/residential/room-addition/1.jpg",
        "/projects/residential/room-addition/2.jpg",
        "/projects/residential/room-addition/3.webp",
        "/projects/residential/room-addition/4.jpg",
        "/projects/residential/room-addition/5.jpg",
      ],
    },
    {
      name: "General Remodeling",
      slug: "general-remodeling",
      coverImage: "/projects/residential/general-remodeling/1.jpg",
      galleryImages: [
        "/projects/residential/general-remodeling/1.jpg",
        "/projects/residential/general-remodeling/2.jpg",
        "/projects/residential/general-remodeling/3.jpg",
        "/projects/residential/general-remodeling/4.jpg",
        "/projects/residential/general-remodeling/5.jpg",
        "/projects/residential/general-remodeling/6.jpg",
        "/projects/residential/general-remodeling/7.jpg",
        "/projects/residential/general-remodeling/8.jpg",
        "/projects/residential/general-remodeling/9.jpg",
        "/projects/residential/general-remodeling/10.jpg",
        "/projects/residential/general-remodeling/11.jpeg",
        "/projects/residential/general-remodeling/12.jpeg",
        "/projects/residential/general-remodeling/13.jpeg",
        "/projects/residential/general-remodeling/14.jpeg",
        "/projects/residential/general-remodeling/15.jpeg",
        "/projects/residential/general-remodeling/16.jpeg",
        "/projects/residential/general-remodeling/17.jpeg",
        "/projects/residential/general-remodeling/18.jpg",
        "/projects/residential/general-remodeling/19.jpg",
        "/projects/residential/general-remodeling/20.jpg",
        "/projects/residential/general-remodeling/21.jpeg",
        "/projects/residential/general-remodeling/22.jpeg",
        "/projects/residential/general-remodeling/23.jpg",
        "/projects/residential/general-remodeling/24.jpg",
        "/projects/residential/general-remodeling/25.jpg",
        "/projects/residential/general-remodeling/26.jpg",
        "/projects/residential/general-remodeling/27.jpg",
        "/projects/residential/general-remodeling/28.jpg",
        "/projects/residential/general-remodeling/29.jpg",
        "/projects/residential/general-remodeling/30.jpg",
        "/projects/residential/general-remodeling/31.jpg",
      ],
    },
    {
      name: "Interior Painting",
      slug: "interior-painting",
      coverImage: "/projects/residential/interior-painting/1.jpg",
      galleryImages: [
        "/projects/residential/interior-painting/1.jpg",
        "/projects/residential/interior-painting/2.jpg",
        "/projects/residential/interior-painting/3.jpg",
        "/projects/residential/interior-painting/4.jpg",
        "/projects/residential/interior-painting/5.jpg",
        "/projects/residential/interior-painting/6.jpg",
        "/projects/residential/interior-painting/7.jpg",
        "/projects/residential/interior-painting/8.jpg",
      ],
    },
    {
      name: "Exterior Painting",
      slug: "exterior-painting",
      coverImage: "/projects/residential/exterior-painting/1.jpg",
      galleryImages: [
        "/projects/residential/exterior-painting/1.jpg",
        "/projects/residential/exterior-painting/2.jpg",
        "/projects/residential/exterior-painting/3.jpg",
        "/projects/residential/exterior-painting/4.jpg",
        "/projects/residential/exterior-painting/5.jpg",
        "/projects/residential/exterior-painting/6.jpg",
        "/projects/residential/exterior-painting/7.jpg",
      ],
    },
  ],
  commercialClients: [
    {
      name: "Bank of America",
      slug: "bank-of-america",
      logoSrc: "/projects/commercial/clients/bank-of-america.png",
      hasGallery: true,
      galleryImages: [
        "/projects/commercial/bank-of-america/1.jpg",
        "/projects/commercial/bank-of-america/2.jpg",
        "/projects/commercial/bank-of-america/3.jpg",
        "/projects/commercial/bank-of-america/4.jpg",
        "/projects/commercial/bank-of-america/5.jpg",
        "/projects/commercial/bank-of-america/6.jpg",
        "/projects/commercial/bank-of-america/7.jpg",
      ],
    },
    {
      name: "Amtrak",
      slug: "amtrak",
      logoSrc: "/projects/commercial/clients/amtrak.png",
      hasGallery: true,
      galleryImages: [
        "/projects/commercial/amtrak/1.jpg",
        "/projects/commercial/amtrak/2.jpg",
        "/projects/commercial/amtrak/3.jpg",
        "/projects/commercial/amtrak/4.jpg",
        "/projects/commercial/amtrak/5.jpg",
        "/projects/commercial/amtrak/6.jpg",
      ],
    },
    {
      name: "Corner Bakery",
      slug: "corner-bakery",
      logoSrc: "/projects/commercial/clients/corner-bakery.png",
      hasGallery: true,
      galleryImages: [
        "/projects/commercial/corner-bakery/1.jpg",
        "/projects/commercial/corner-bakery/2.jpg",
        "/projects/commercial/corner-bakery/3.jpg",
        "/projects/commercial/corner-bakery/4.jpg",
      ],
    },
    {
      name: "Verizon",
      slug: "verizon",
      logoSrc: "/projects/commercial/clients/verizon.png",
      hasGallery: true,
      galleryImages: [
        "/projects/commercial/verizon/1.jpg",
        "/projects/commercial/verizon/2.jpg",
        "/projects/commercial/verizon/3.jpg",
        "/projects/commercial/verizon/4.jpg",
      ],
    },
    {
      name: "Andersen",
      slug: "andersen",
      logoSrc: "/projects/commercial/clients/andersen.png",
      hasGallery: true,
      galleryImages: [
        "/projects/commercial/andersen/1.jpg",
        "/projects/commercial/andersen/2.jpg",
        "/projects/commercial/andersen/3.jpg",
        "/projects/commercial/andersen/4.jpg",
        "/projects/commercial/andersen/5.jpg",
        "/projects/commercial/andersen/6.jpg",
        "/projects/commercial/andersen/7.jpg",
      ],
    },
    {
      name: "Sierra Pacific Windows",
      slug: "sierra-pacific",
      logoSrc: "/projects/commercial/clients/sierra-pacific.png",
      hasGallery: true,
      galleryImages: [
        "/projects/commercial/sierra-pacific/1.jpg",
        "/projects/commercial/sierra-pacific/2.jpg",
        "/projects/commercial/sierra-pacific/3.jpg",
        "/projects/commercial/sierra-pacific/4.jpg",
        "/projects/commercial/sierra-pacific/5.jpg",
        "/projects/commercial/sierra-pacific/6.jpg",
        "/projects/commercial/sierra-pacific/7.jpg",
      ],
    },
  ],
  commercialPartners: [
    // Clients we've also worked with (no dedicated gallery)
    {
      name: "Home Depot",
      logoSrc: "/projects/commercial/clients/home-depot.jpg",
    },
    {
      name: "California Department of Veterans Affairs",
      logoSrc: "/projects/commercial/clients/ca-vet.jpg",
    },
    {
      name: "Veterans Association",
      logoSrc: "/projects/commercial/clients/ca-veterans-affairs.jpg",
    },
  ],
  industrialPartners: [
    {
      name: "Southern California Edison",
      logoSrc: "/projects/industrial/clients/sce.png",
    },
    {
      name: "RD Olson Construction",
      logoSrc: "/projects/industrial/clients/rd-olson.jpg",
    },
    {
      name: "Prologis",
      logoSrc: "/projects/industrial/clients/prologis.png",
    },
    {
      name: "Industrial Partner",
      logoSrc: "/projects/industrial/clients/industrial-partner.png",
    },
  ],
};

export const TESTIMONIALS = {
  pageTitle: "What Our Clients Say",
  pageDescription: "Don't just take our word for it. See what our satisfied customers have to say about working with JSL Construction.",
  googleEmbed: {
    provider: "trustindex",
    embedHtml: null, // Paste Trustindex or Google Reviews embed code here
  },
  youtubeCtaText: "Head over to our YouTube Channel for more videos",
  youtubeUrl: "https://www.youtube.com/@JSLConstruction-t6t",
  galleryImages: [
    // Add testimonial gallery images here
  ],
};

export const CONTACT = {
  pageTitle: "Contact Us",
  pageDescription: "Ready to start your project? Get in touch with our team for a free estimate.",
  formFields: {
    projectTypes: [
      "Residential - Kitchen",
      "Residential - Bathroom",
      "Residential - Room Addition",
      "Residential - ADU",
      "Residential - Roofing",
      "Residential - Windows",
      "Residential - Painting",
      "Residential - Pool",
      "Residential - Other",
      "Commercial Project",
      "Industrial Project",
    ],
  },
};

// Type exports for TypeScript
export type ResidentialCategory = (typeof PROJECTS.residentialCategories)[number];
export type CommercialClient = (typeof PROJECTS.commercialClients)[number];
export type CommercialPartner = (typeof PROJECTS.commercialPartners)[number];
export type ClientLogo = { name: string; logoSrc: string; href?: string };


