/* =====================================================================
   YOUR WEBSITE CONTENT
   ---------------------------------------------------------------------
   Edit the text in this file to update your website. You don't need to
   touch index.html or artworks.html.

   Simple rules so nothing breaks:
   • Keep text inside "double quotes".
   • Keep the comma , at the end of each line or item.
   • To add an item to a list, copy an existing one (from { to },)
     and paste it right below, then change the text.
   • After saving, upload this file to GitHub to update your site.
   ===================================================================== */

window.SITE = {

  /* ---------- About you ---------- */
  name: "Mark Daniel Lao",
  location: "Information Technology · Boracay, Philippines",
  photo: "profile.jpg",

  // The job titles that type out one after another under your name
  roles: [
    "IT Officer",
    "Network & Systems Specialist",
    "IT Support Team Leader",
    "Graphic Designer"
  ],

  summary: "I keep hotels running on reliable technology. For over 7 years I've managed networks, servers, guest Wi-Fi, CCTV and POS systems for resorts in Boracay, and supported the people who depend on them every day.",

  // Quick facts shown in the box at the top right
  facts: [
    ["experience", "7+ years"],
    ["industry",   "Hospitality"],
    ["current",    "Alta Vista De Boracay"],
    ["stack",      "Windows · Ubuntu · VMs"],
    ["automation", "Power Automate"],
    ["degree",     "BS IT, 2018"]
  ],

  /* ---------- Video introduction ----------
     To remove the video section, change file to "" */
  introVideo: {
    file: "intro.mp4",
    poster: "intro-poster.jpg",
    length: "55 sec"
  },

  /* ---------- What I do (the three boxes) ---------- */
  focus: [
    {
      tag: "LAN · Wi-Fi · TCP/IP",
      title: "Networks that stay up",
      text: "Design, maintain and troubleshoot LAN and Wi-Fi coverage across guest rooms, offices and operational areas."
    },
    {
      tag: "Servers · VMs · Docker",
      title: "Systems and servers",
      text: "Administer and monitor Windows and Linux servers and virtual machines so core hotel systems stay reliable."
    },
    {
      tag: "Helpdesk · Automation",
      title: "Support and efficiency",
      text: "Resolve issues for every department, keep IT assets maintained, and automate admin workflows with Power Automate."
    }
  ],

  /* ---------- Work experience (newest first) ----------
     Set current: true for the job you have now. */
  jobs: [
    {
      title: "IT Officer",
      company: "Alta Vista De Boracay",
      dates: "2026 – Present",
      current: true,
      points: [
        "Provide technical support for hardware, software, application and system issues across hotel departments.",
        "Manage network infrastructure, including LAN, Wi-Fi, connectivity and network equipment.",
        "Administer and monitor servers, virtual machines and essential IT systems.",
        "Perform preventive maintenance, system checks and IT asset management.",
        "Prepare procurement requests and technical documentation; coordinate with suppliers and service providers.",
        "Build workflow automations that streamline administrative processes.",
        "Work with software vendors on troubleshooting, maintenance and issue resolution."
      ]
    },
    {
      title: "IT Team Leader",
      company: "Henann Palm Beach Resort",
      dates: "2018 – 2026",
      current: false,
      points: [
        "Led day-to-day IT support operations for all hotel departments.",
        "Maintained and troubleshot network infrastructure, guest Wi-Fi, CCTV, POS systems and hotel IT equipment.",
        "Ran routine preventive maintenance to minimize system interruptions.",
        "Coordinated resolutions to technical concerns to keep hotel operations uninterrupted.",
        "Maintained network coverage and connectivity across guest rooms and operational areas.",
        "Guided non-technical staff through basic troubleshooting.",
        "Supported implementation and upkeep of hotel technology systems."
      ]
    },
    {
      title: "IT Support Intern",
      company: "DOLE Internship Program · Metro Boracay Police Task Force",
      dates: "May – Oct 2018",
      current: false,
      points: [
        "Supported the task force during the Boracay Island Rehabilitation period.",
        "Prepared presentations for monthly security updates.",
        "Handled computer and printer maintenance and basic technical support."
      ]
    }
  ],

  /* ---------- Skills ---------- */
  skills: [
    {
      group: "IT Infrastructure & Networking",
      items: ["LAN/WAN Administration", "Network Troubleshooting", "Wi-Fi Infrastructure", "TCP/IP & Connectivity", "Network Equipment Configuration"]
    },
    {
      group: "Systems & Server Administration",
      items: ["Windows Systems Administration", "Ubuntu/Linux (Intermediate)", "Virtualization & VM Management", "Docker Fundamentals", "Server Monitoring & Maintenance"]
    },
    {
      group: "Technical Support & Operations",
      items: ["Hardware & Software Troubleshooting", "IT Helpdesk & End-User Support", "Preventive Maintenance", "IT Asset & Inventory Management", "CCTV & POS Systems"]
    },
    {
      group: "Design & Additional",
      items: ["Graphic Design", "Video Editing", "Microsoft Power Automate", "Vendor Coordination", "IT Procurement Support"]
    }
  ],

  /* ---------- Education & languages ---------- */
  education: [
    {
      degree: "Bachelor of Science in Information Technology",
      school: "STI College Kalibo",
      years: "2014 – 2018"
    }
  ],

  languages: [
    ["Filipino / Tagalog", "Fluent"],
    ["English", "Professional working proficiency"]
  ],

  /* ---------- Contact ---------- */
  contact: {
    email: "laomarkdaniel009@gmail.com",
    phone: "+63 939 413 4158",
    location: "Malay, Aklan, Philippines",

    // Contact form: paste your Formspree link between the quotes,
    // e.g. "https://formspree.io/f/abcdwxyz". Leave "" to hide the form.
    formEndpoint: ""
  },

  /* ---------- Artworks ----------
     Image and video files go in the "artworks" folder.
     file:  the file name WITHOUT .jpg / .mp4
     cat:   one or more filter names, separated by spaces
            (drinks, events, community, motion)
     video: true for videos (also needs a "<file>-poster.jpg" preview image)
     featured: true to show it on the main page (pick 4)
     tall: true for very tall images like banners */
  artworkFilters: [
    ["drinks", "Food & Drinks"],
    ["events", "Events"],
    ["community", "Health & Community"],
    ["motion", "Video & Motion"]
  ],

  artworks: [
    { file: "fantasy-event", title: "A Festive Fantasy Parade", meta: "Animated event poster", cat: "motion events", video: true },
    { file: "alan-wake", title: "Alan Wake in 1 Minute", meta: "Short-form video edit", cat: "motion", video: true },
    { file: "tomb-raider", title: "Shadow of the Tomb Raider in 50 Seconds", meta: "Short-form video edit", cat: "motion", video: true },
    { file: "death-stranding", title: "Death Stranding in 1 Minute", meta: "Short-form video edit", cat: "motion", video: true },
    { file: "love-at-first-bite", title: "Love at First Bite", meta: "Valentine's dinner promotion", cat: "events drinks", featured: true },
    { file: "aklan-oyster", title: "Aklan Oyster", meta: "Menu poster", cat: "drinks", featured: true },
    { file: "holiday-cocktails", title: "Holiday Cocktails", meta: "Seasonal drinks menu", cat: "drinks events", featured: true },
    { file: "bbq-nights", title: "BBQ Nights", meta: "Restaurant promotion", cat: "drinks events", featured: true },
    { file: "all-day-happy-hour", title: "All Day Happy Hour", meta: "Bar promotion", cat: "drinks" },
    { file: "signature-drinks", title: "Signature Drinks", meta: "Combined drinks menu", cat: "drinks" },
    { file: "seabreeze-kiss-potion", title: "Seabreeze & Kiss Potion", meta: "Cocktail poster", cat: "drinks" },
    { file: "caffe-dolce", title: "Caffe' Dolce", meta: "Drink poster", cat: "drinks" },
    { file: "beer-bomb", title: "Beer Bomb", meta: "Drink poster", cat: "drinks" },
    { file: "v20-cocktail", title: "V.2.0", meta: "Cocktail poster", cat: "drinks" },
    { file: "blood-drive", title: "3rd Quarter Blood Drive", meta: "Company outreach event", cat: "community events" },
    { file: "crossway-kidney-care", title: "Crossway Kidney Care", meta: "Dialysis center banner", cat: "community", tall: true }
  ]
};
