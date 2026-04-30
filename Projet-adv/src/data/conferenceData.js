export const conferenceInfo = {
  shortName: "ISCP 2026",
  name: "International Scientific Conference 2026",
  dates: "12-14 November 2026",
  location: "Algiers, Algeria",
  venue: "International Conference Centre Abdelatif Rahal",
  contactEmail: "contact@iscp2026.dz",
};

export const algerianSpeakers = [
  {
    id: "habiba-zerkaoui-drias",
    name: "Prof. Habiba Zerkaoui Drias",
    role: "Professor of Computer Science, USTHB",
    specialty: "Keynote Speaker",
    track: "Keynote",
    country: "Algeria",
    tone: "teal",
    tags: ["Artificial Intelligence", "Data Mining", "Multi-Agent Systems"],
    topic: "Trustworthy Artificial Intelligence for Algerian Research Platforms",
    bio:
      "Prof. Habiba Zerkaoui Drias is a computer science professor at the University of Science and Technology Houari Boumediene and a founding member of the Algerian Academy of Science and Technology. Her work spans artificial intelligence, data mining, machine learning, multi-agent systems, and intelligent computer systems.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "mohamed-el-amine-slimani",
    name: "Dr. Mohamed El Amine Slimani",
    role: "Assistant Professor, USTHB / CDER Associate Researcher",
    specialty: "Energy Systems Speaker",
    track: "Featured",
    country: "Algeria",
    tone: "gold",
    tags: ["Solar Energy", "Photovoltaic/Thermal Systems", "Heat Transfer"],
    topic: "Solar Photovoltaic/Thermal Systems for North African Campuses",
    bio:
      "Dr. Mohamed El Amine Slimani works on renewable energy, energy conversion, thermodynamics, fluid mechanics, and combined solar photovoltaic/thermal systems, with research links to USTHB and the Renewable Energy Development Centre.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "djamel-bektache",
    name: "Dr. Djamel Bektache",
    role: "Associate Professor, University of Souk Ahras",
    specialty: "Computer Science Panelist",
    track: "Panel",
    country: "Algeria",
    tone: "navy",
    tags: ["Computer Science", "Engineering Education", "Digital Systems"],
    topic: "Building Research Capacity Through Regional Computer Science Programs",
    bio:
      "Dr. Djamel Bektache is an associate professor in the Department of Computer Science at the University of Souk Ahras, where he is listed as head of department within the Faculty of Science and Technology.",
    image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "abdelkader-braouna",
    name: "Dr. Abdelkader Braouna",
    role: "Associate Professor, University of Souk Ahras",
    specialty: "AI Track Chair",
    track: "Workshop",
    country: "Algeria",
    tone: "teal",
    tags: ["Artificial Intelligence", "Web Intelligence", "Doctoral Training"],
    topic: "Web and Artificial Intelligence Methods for Public-Value Services",
    bio:
      "Dr. Abdelkader Braouna is listed by the University of Souk Ahras computer science department as scientific committee president and as doctorate speciality lead for artificial intelligence.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
  },
];

export const researchThemes = [
  {
    title: "Artificial Intelligence",
    text: "Trustworthy AI, intelligent systems, data mining, and research platforms for public-value services.",
  },
  {
    title: "Renewable Energy",
    text: "Solar systems, energy conversion, heat transfer, smart grids, and sustainable campus infrastructure.",
  },
  {
    title: "Data Science",
    text: "Evidence-driven analytics, open research data, reproducible pipelines, and decision-support tools.",
  },
  {
    title: "Cybersecurity",
    text: "Secure digital services, resilient academic platforms, privacy, and critical infrastructure protection.",
  },
];

export const agendaSessions = [
  {
    time: "09:00 AM",
    duration: "60 mins",
    tag: "Keynote",
    room: "Auditorium A",
    title: "Trustworthy Artificial Intelligence for Algerian Research Platforms",
    text: "A keynote on AI governance, data mining, multi-agent systems, and practical trust in academic digital services.",
    speaker: "Prof. Habiba Zerkaoui Drias",
  },
  {
    time: "10:30 AM",
    duration: "90 mins",
    tag: "Panel",
    room: "Hall B",
    title: "From Computer Science Departments to National Innovation Capacity",
    text: "A discussion on doctoral training, regional research teams, and the role of universities in Algeria's digital transition.",
    speaker: "Dr. Djamel Bektache, Dr. Abdelkader Braouna",
  },
  {
    time: "12:30 PM",
    duration: "60 mins",
    tag: "Break",
    room: "Poster Hall",
    title: "Networking Lunch & Poster Session",
    text: "Poster discovery with doctoral students and researchers from Algerian universities and research centres.",
    speaker: "Open floor",
  },
  {
    time: "02:00 PM",
    duration: "45 mins",
    tag: "Energy",
    room: "Room C",
    title: "Solar Photovoltaic/Thermal Systems for North African Campuses",
    text: "A technical session on combined solar systems, energy conversion, and heat-transfer research for sustainable facilities.",
    speaker: "Dr. Mohamed El Amine Slimani",
  },
];
