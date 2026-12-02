const speciesData = [
  {
    id: 1,
    name: "Bengal Tiger",
    sci: "Panthera tigris tigris",
    category: "Animal",
    status: "Endangered",
    statusKey: "EN",
    statusColor: "#ef4444",
    statusBg: "rgba(239, 68, 68, 0.15)",
    habitat: "Forest",
    region: "Central & Eastern India",
    regionKey: "central",
    image: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1549480017-d76466a4b7e8?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1602491453631-e2a5ad90a131?auto=format&fit=crop&w=600&q=80"
    ],
    population: "~3,167 in India",
    diet: "Carnivore",
    lifespan: "10–15 years (wild)",
    threats: ["Habitat fragmentation", "Poaching & illegal trade", "Human-wildlife conflict"],
    desc: "The Bengal tiger is the national animal of India and a keystone species in its ecosystem. It plays a crucial role in maintaining the balance of the forest food web. India currently harbors over 75% of the world's wild tiger population across 54 Tiger Reserves.",
    facts: [
      "No two Bengal tigers have the same stripe pattern — each is as unique as human fingerprints.",
      "Tigers love water and are strong swimmers capable of crossing rivers up to 7 km wide.",
      "A tiger's roar can be heard from as far as 3 kilometers away."
    ],
    stateDistribution: [
      { state: "Madhya Pradesh", ratio: 31, count: "785 tigers", color: "#10b981" },
      { state: "Karnataka", ratio: 22, count: "563 tigers", color: "#34d399" },
      { state: "Uttarakhand", ratio: 21, count: "560 tigers", color: "#6ee7b7" },
      { state: "Maharashtra", ratio: 16, count: "444 tigers", color: "#a7f3d0" },
      { state: "West Bengal & Others", ratio: 10, count: "300+ tigers", color: "#d1fae5" }
    ],
    mapPins: [
      { name: "Kanha & Bandhavgarh", state: "Madhya Pradesh", cx: 480, cy: 450, density: "High" },
      { name: "Nagarhole & Bandipur", state: "Karnataka", cx: 380, cy: 680, density: "High" },
      { name: "Jim Corbett", state: "Uttarakhand", cx: 400, cy: 260, density: "High" },
      { name: "Sundarbans Mangroves", state: "West Bengal", cx: 700, cy: 470, density: "Medium" },
      { name: "Tadoba", state: "Maharashtra", cx: 460, cy: 530, density: "Medium" }
    ]
  },
  {
    id: 2,
    name: "Nilgiri Tahr",
    sci: "Nilgiritragus hylocrius",
    category: "Animal",
    status: "Vulnerable",
    statusKey: "VU",
    statusColor: "#f59e0b",
    statusBg: "rgba(245, 158, 11, 0.15)",
    habitat: "Mountain",
    region: "Western Ghats",
    regionKey: "western_ghats",
    image: "https://images.unsplash.com/photo-1535083783855-76ae62b2914e?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1535083783855-76ae62b2914e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1575550959106-5a7defe28b56?auto=format&fit=crop&w=600&q=80"
    ],
    population: "~3,122 in wild",
    diet: "Herbivore (Grasses & Forbs)",
    lifespan: "12–14 years",
    threats: ["Habitat loss due to monoculture plantations", "Invasive wattle & pine species", "Poaching"],
    desc: "The Nilgiri Tahr is an endangered ungulate endemic to the high-altitude shola grasslands and rocky crags of the Western Ghats. Known for exceptional agility on steep cliffs, adult males develop a distinctive light saddle mark on their back.",
    facts: [
      "It is the only mountain ungulate in southern India.",
      "Over 60% of the entire population resides in Eravikulam National Park in Munnar, Kerala."
    ],
    stateDistribution: [
      { state: "Kerala (Eravikulam & Periyar)", ratio: 62, count: "~1,950 individuals", color: "#10b981" },
      { state: "Tamil Nadu (Anamalai & Nilgiris)", ratio: 38, count: "~1,170 individuals", color: "#34d399" }
    ],
    mapPins: [
      { name: "Eravikulam National Park", state: "Kerala", cx: 370, cy: 750, density: "Very High" },
      { name: "Anamalai Tiger Reserve", state: "Tamil Nadu", cx: 390, cy: 730, density: "High" },
      { name: "Mukurthi Peak", state: "Tamil Nadu", cx: 360, cy: 700, density: "Medium" }
    ]
  },
  {
    id: 3,
    name: "Lion-tailed Macaque",
    sci: "Macaca silenus",
    category: "Animal",
    status: "Endangered",
    statusKey: "EN",
    statusColor: "#ef4444",
    statusBg: "rgba(239, 68, 68, 0.15)",
    habitat: "Forest",
    region: "Western Ghats",
    regionKey: "western_ghats",
    image: "https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?auto=format&fit=crop&w=600&q=80"
    ],
    population: "~4,000 in wild",
    diet: "Omnivore (Fruits, seeds, insects)",
    lifespan: "20–30 years",
    threats: ["Canopy fragmentation", "Roadkill collisions", "Hydroelectric dam projects"],
    desc: "An arboreal primate endemic to the evergreen rainforests of the Western Ghats. Characterized by its magnificent silver-white mane surrounding the face and a lion-like tufted tail tip.",
    facts: [
      "They spend over 99% of their lifetime in the upper rainforest canopy and rarely touch the ground.",
      "Their loud 'whoo-whoo' territorial calls can carry over 1 kilometer through dense rainforest."
    ],
    stateDistribution: [
      { state: "Karnataka (Sharavathi & Kudremukh)", ratio: 45, count: "~1,800", color: "#10b981" },
      { state: "Kerala (Silent Valley & Shendurney)", ratio: 35, count: "~1,400", color: "#34d399" },
      { state: "Tamil Nadu (Kalakkad Mundanthurai)", ratio: 20, count: "~800", color: "#6ee7b7" }
    ],
    mapPins: [
      { name: "Silent Valley National Park", state: "Kerala", cx: 360, cy: 710, density: "High" },
      { name: "Kudremukh Forest Range", state: "Karnataka", cx: 340, cy: 640, density: "High" },
      { name: "Kalakkad Mundanthurai", state: "Tamil Nadu", cx: 380, cy: 780, density: "Medium" }
    ]
  },
  {
    id: 4,
    name: "Malabar Giant Squirrel",
    sci: "Ratufa indica",
    category: "Animal",
    status: "Vulnerable",
    statusKey: "VU",
    statusColor: "#f59e0b",
    statusBg: "rgba(245, 158, 11, 0.15)",
    habitat: "Forest",
    region: "Western & Eastern Ghats",
    regionKey: "western_ghats",
    image: "https://images.unsplash.com/photo-1507666405895-422eee7d517f?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1507666405895-422eee7d517f?auto=format&fit=crop&w=600&q=80"
    ],
    population: "Stable but localized",
    diet: "Herbivore (Seeds, fruits, bark)",
    lifespan: "15–20 years in captivity",
    threats: ["Tree lopping", "Loss of continuous tree canopies", "Forest fires"],
    desc: "Known for its multi-colored coat consisting of deep maroon, burnt orange, and cream patches. It is one of the largest tree squirrels in the world, capable of making leaps of up to 6 meters between branches.",
    facts: [
      "Can measure over 1 meter long including its luxurious bushy tail.",
      "Builds multiple globe-shaped twig nests (dreys) in tall trees for resting and raising pups."
    ],
    stateDistribution: [
      { state: "Maharashtra (Bhimashankar)", ratio: 30, count: "Significant density", color: "#10b981" },
      { state: "Karnataka (Western Ghats)", ratio: 35, count: "Widespread", color: "#34d399" },
      { state: "Kerala & Tamil Nadu", ratio: 25, count: "Dense populations", color: "#6ee7b7" },
      { state: "Odisha & Eastern Ghats", ratio: 10, count: "Isolated pockets", color: "#a7f3d0" }
    ],
    mapPins: [
      { name: "Bhimashankar Sanctuary", state: "Maharashtra", cx: 330, cy: 520, density: "Very High" },
      { name: "Bandipur & Wayanad", state: "Karnataka/Kerala", cx: 360, cy: 690, density: "High" }
    ]
  },
  {
    id: 5,
    name: "Indian Elephant",
    sci: "Elephas maximus indicus",
    category: "Animal",
    status: "Vulnerable",
    statusKey: "VU",
    statusColor: "#f59e0b",
    statusBg: "rgba(245, 158, 11, 0.15)",
    habitat: "Forest",
    region: "Southern & North-East India",
    regionKey: "deccan",
    image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1574063413132-355dbfd83e25?auto=format&fit=crop&w=600&q=80"
    ],
    population: "~29,964 in India",
    diet: "Herbivore (Consumes up to 150kg forage/day)",
    lifespan: "60–70 years",
    threats: ["Linear infrastructure (Railway tracks)", "Electric fencing", "Crop raiding conflict"],
    desc: "Regarded as cultural icons and flagship forest engineers. Indian elephants create paths in dense foliage, disperse keystone tree seeds, and create water holes during droughts that sustain hundreds of other species.",
    facts: [
      "A herd is led by the oldest and wisest matriarch female.",
      "Elephants communicate across long distances through infrasound seismic rumbles inaudible to humans."
    ],
    stateDistribution: [
      { state: "Karnataka", ratio: 21, count: "6,049 elephants", color: "#10b981" },
      { state: "Assam", ratio: 19, count: "5,719 elephants", color: "#34d399" },
      { state: "Kerala", ratio: 18, count: "5,706 elephants", color: "#6ee7b7" },
      { state: "Tamil Nadu", ratio: 14, count: "4,000+ elephants", color: "#a7f3d0" },
      { state: "Odisha, Bengal, Others", ratio: 28, count: "8,000+ elephants", color: "#d1fae5" }
    ],
    mapPins: [
      { name: "Kaziranga & Manas", state: "Assam", cx: 800, cy: 360, density: "Very High" },
      { name: "Nilgiri Biosphere", state: "Karnataka/TN/Kerala", cx: 370, cy: 700, density: "Highest in Asia" }
    ]
  },
  {
    id: 6,
    name: "Purple Sunbird",
    sci: "Cinnyris asiaticus",
    category: "Bird",
    status: "Least Concern",
    statusKey: "LC",
    statusColor: "#10b981",
    statusBg: "rgba(16, 185, 129, 0.15)",
    habitat: "Grassland",
    region: "Pan India",
    regionKey: "grasslands",
    image: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=600&q=80"
    ],
    population: "Widespread & abundant",
    diet: "Nectarivore & Insectivore",
    lifespan: "4–6 years",
    threats: ["Pesticide overuse reducing flower bloom health"],
    desc: "A tiny, active nectar-feeding bird found across open forests, gardens, and urban scrub in India. Breeding males sport metallic purple-black plumage with iridescent blue and copper sheens.",
    facts: [
      "They can hover briefly in front of flowers just like hummingbirds while sipping nectar.",
      "Crucial pollinator for several native flowering trees including Flame of the Forest."
    ],
    stateDistribution: [
      { state: "Peninsular India (Deccan)", ratio: 40, count: "Common", color: "#10b981" },
      { state: "Gangetic Plains & North", ratio: 35, count: "Abundant", color: "#34d399" },
      { state: "Arid & Western Zones", ratio: 25, count: "Very Common", color: "#6ee7b7" }
    ],
    mapPins: [
      { name: "Deccan Scrublands", state: "Karnataka/AP", cx: 440, cy: 620, density: "High" },
      { name: "Indo-Gangetic Basin", state: "UP/Bihar", cx: 580, cy: 370, density: "High" }
    ]
  },
  {
    id: 7,
    name: "Indian Peafowl",
    sci: "Pavo cristatus",
    category: "Bird",
    status: "Least Concern",
    statusKey: "LC",
    statusColor: "#10b981",
    statusBg: "rgba(16, 185, 129, 0.15)",
    habitat: "Forest",
    region: "Pan India",
    regionKey: "forests",
    image: "https://images.unsplash.com/photo-1536514498073-50e69d39c6cf?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1536514498073-50e69d39c6cf?auto=format&fit=crop&w=600&q=80"
    ],
    population: "100,000+",
    diet: "Omnivore (Grains, berries, snakes, insects)",
    lifespan: "15–20 years",
    threats: ["Agricultural pesticide contamination", "Poaching for feathers"],
    desc: "The National Bird of India celebrated for iridescent cobalt blue necks and elaborate eye-spotted tail covert feathers displayed during monsoon courtship dances.",
    facts: [
      "Known to fearlessly hunt and consume venomous juvenile cobras and vipers.",
      "Protected under Schedule I of the Indian Wildlife Protection Act."
    ],
    stateDistribution: [
      { state: "Rajasthan & Gujarat", ratio: 38, count: "High density", color: "#10b981" },
      { state: "Madhya Pradesh & UP", ratio: 32, count: "Widespread", color: "#34d399" },
      { state: "Southern States", ratio: 30, count: "Common", color: "#6ee7b7" }
    ],
    mapPins: [
      { name: "Ranthambore & Keoladeo", state: "Rajasthan", cx: 330, cy: 360, density: "Very High" },
      { name: "Bankapura Peacock Sanctuary", state: "Karnataka", cx: 360, cy: 630, density: "High" }
    ]
  },
  {
    id: 8,
    name: "Snow Leopard",
    sci: "Panthera uncia",
    category: "Animal",
    status: "Vulnerable",
    statusKey: "VU",
    statusColor: "#f59e0b",
    statusBg: "rgba(245, 158, 11, 0.15)",
    habitat: "Mountain",
    region: "Himalayas",
    regionKey: "himalayas",
    image: "https://images.unsplash.com/photo-1549480017-d76466a4b7e8?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1549480017-d76466a4b7e8?auto=format&fit=crop&w=600&q=80"
    ],
    population: "~718 in India",
    diet: "Carnivore (Blue sheep, Asiatic ibex)",
    lifespan: "15–18 years",
    threats: ["Climate warming shrinking alpine snowlines", "Retaliatory killings by pastoralists"],
    desc: "Known as the 'Ghost of the Mountains,' this solitary predator rules the rocky crags of the High Himalayas between 3,000m and 5,500m elevation.",
    facts: [
      "Its massive furry tail serves as a counterweight when leaping and wraps around its face as a blanket against sub-zero winds.",
      "Paws act like natural snowshoes with fur padding on the soles."
    ],
    stateDistribution: [
      { state: "Ladakh", ratio: 66, count: "477 individuals", color: "#10b981" },
      { state: "Himachal Pradesh", ratio: 17, count: "124 individuals", color: "#34d399" },
      { state: "Uttarakhand", ratio: 12, count: "88 individuals", color: "#6ee7b7" },
      { state: "Sikkim & Arunachal", ratio: 5, count: "29 individuals", color: "#a7f3d0" }
    ],
    mapPins: [
      { name: "Hemis National Park", state: "Ladakh", cx: 330, cy: 130, density: "Highest on Earth" },
      { name: "Spiti Valley", state: "Himachal Pradesh", cx: 360, cy: 190, density: "High" }
    ]
  },
  {
    id: 9,
    name: "Indian Rhinoceros",
    sci: "Rhinoceros unicornis",
    category: "Animal",
    status: "Vulnerable",
    statusKey: "VU",
    statusColor: "#f59e0b",
    statusBg: "rgba(245, 158, 11, 0.15)",
    habitat: "Grassland",
    region: "Assam & Bengal Floodplains",
    regionKey: "grasslands",
    image: "https://images.unsplash.com/photo-1575550959106-5a7defe28b56?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1575550959106-5a7defe28b56?auto=format&fit=crop&w=600&q=80"
    ],
    population: "~4,014 in wild",
    diet: "Herbivore (Tall floodplain grasses)",
    lifespan: "35–45 years",
    threats: ["Annual catastrophic Brahmaputra floods", "Horn poaching attempts"],
    desc: "The armored giant of northeast India with a single keratin horn and skin folds that resemble natural armor plates. Rebounded from under 200 individuals in 1905 to over 4,000 today through intense armed anti-poaching patrol.",
    facts: [
      "Kaziranga National Park in Assam holds over 70% of the world's remaining population.",
      "Despite their 2-ton weight, they can sprint at speeds up to 55 km/h."
    ],
    stateDistribution: [
      { state: "Assam (Kaziranga, Orang, Pobitora)", ratio: 88, count: "2,613 rhinos", color: "#10b981" },
      { state: "West Bengal (Jaldapara, Gorumara)", ratio: 11, count: "347 rhinos", color: "#34d399" },
      { state: "Uttar Pradesh (Dudhwa Reintroduction)", ratio: 1, count: "40+ rhinos", color: "#6ee7b7" }
    ],
    mapPins: [
      { name: "Kaziranga National Park", state: "Assam", cx: 820, cy: 360, density: "Highest in the World" },
      { name: "Jaldapara National Park", state: "West Bengal", cx: 740, cy: 350, density: "High" }
    ]
  }
];

const regionsData = [
  {
    key: "western_ghats",
    name: "Western Ghats",
    tagline: "Rich in endemic species & UNESCO World Heritage Hotspot",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
    speciesCount: 740,
    dominantHabitat: "Tropical Rainforest & Shola Grasslands",
    statesCovered: ["Maharashtra", "Goa", "Karnataka", "Kerala", "Tamil Nadu"],
    hotspotRank: "#1 in India"
  },
  {
    key: "coastal",
    name: "Coastal Region",
    tagline: "Mangroves, Marine Sanctuaries & Turtle Nesting Beaches",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80",
    speciesCount: 420,
    dominantHabitat: "Mangroves & Coral Reefs",
    statesCovered: ["Gujarat", "Goa", "Odisha", "West Bengal", "Andaman & Nicobar"],
    hotspotRank: "#4 in India"
  },
  {
    key: "deccan",
    name: "Deccan Plateau",
    tagline: "Dry Deciduous, Scrub Forests & Elephant Corridors",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80",
    speciesCount: 380,
    dominantHabitat: "Dry Deciduous & Scrublands",
    statesCovered: ["Karnataka", "Telangana", "Andhra Pradesh", "Maharashtra"],
    hotspotRank: "#3 in India"
  },
  {
    key: "forests",
    name: "Central Forest Region",
    tagline: "Heartland of the Bengal Tiger & Sal Forests",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=400&q=80",
    speciesCount: 560,
    dominantHabitat: "Moist & Dry Sal Broadleaf Forests",
    statesCovered: ["Madhya Pradesh", "Chhattisgarh", "Jharkhand", "Odisha"],
    hotspotRank: "#2 in India"
  },
  {
    key: "grasslands",
    name: "Grasslands & Floodplains",
    tagline: "Savannas, Thar Desert & Brahmaputra Wetlands",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=400&q=80",
    speciesCount: 310,
    dominantHabitat: "Alluvial Grassland & Semi-Arid Steppe",
    statesCovered: ["Rajasthan", "Gujarat", "Assam", "Uttar Pradesh"],
    hotspotRank: "#5 in India"
  }
];

const aiRecognitionDemos = {
  peafowl: {
    name: "Indian Peafowl",
    sci: "Pavo cristatus",
    status: "Least Concern",
    statusKey: "LC",
    confidence: "98.4%",
    image: "https://images.unsplash.com/photo-1536514498073-50e69d39c6cf?auto=format&fit=crop&w=600&q=80",
    habitat: "Forest & Grassland",
    diet: "Omnivore",
    speciesId: 7
  },
  tiger: {
    name: "Bengal Tiger",
    sci: "Panthera tigris tigris",
    status: "Endangered",
    statusKey: "EN",
    confidence: "99.1%",
    image: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=600&q=80",
    habitat: "Forest",
    diet: "Carnivore",
    speciesId: 1
  }
};