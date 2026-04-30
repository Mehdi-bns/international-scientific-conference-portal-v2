export const conferenceSeed = {
  name: "International Scientific Conference 2026",
  slogan: "Algerian Research, Collaboration, and Sustainable Innovation",
  description:
    "A 2026 Algiers conference dataset for Algerian research, agenda, registration, submission tracking, and certificate workflows.",
  startDate: new Date("2026-11-12T08:00:00.000Z"),
  endDate: new Date("2026-11-14T17:30:00.000Z"),
  venue: "International Conference Centre Abdelatif Rahal",
  city: "Algiers",
  country: "Algeria",
  contactEmail: "contact@iscp2026.dz",
  isActive: true,
};

export const themeSeeds = [
  {
    key: "ai",
    code: "AI",
    label: "Artificial Intelligence",
    description: "Applied AI, responsible systems, and intelligent services.",
    displayOrder: 1,
  },
  {
    key: "data",
    code: "DATA",
    label: "Data Science and Analytics",
    description: "Data pipelines, predictive analytics, and evidence-driven research.",
    displayOrder: 2,
  },
  {
    key: "energy",
    code: "ENERGY",
    label: "Sustainable Energy Systems",
    description: "Smart energy, renewable systems, and sustainable infrastructure.",
    displayOrder: 3,
  },
];

export const speakerSeeds = [
  {
    key: "habiba",
    fullName: "Prof. Habiba Zerkaoui Drias",
    academicTitle: "Professor",
    affiliation: "University of Science and Technology Houari Boumediene",
    country: "Algeria",
    topic: "Trustworthy Artificial Intelligence for Algerian Research Platforms",
    biography:
      "Computer science professor at USTHB and founding member of the Algerian Academy of Science and Technology, with work spanning AI, data mining, machine learning, multi-agent systems, and intelligent computer systems.",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80",
    email: "speaker-habiba@iscp2026.dz",
  },
  {
    key: "slimani",
    fullName: "Dr. Mohamed El Amine Slimani",
    academicTitle: "Associate Professor",
    affiliation: "USTHB / Renewable Energy Development Centre",
    country: "Algeria",
    topic: "Solar Photovoltaic/Thermal Systems for North African Campuses",
    biography:
      "Researcher in renewable energy, energy conversion, thermodynamics, fluid mechanics, heat transfer, and combined solar photovoltaic/thermal systems.",
    photoUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80",
    email: "speaker-slimani@iscp2026.dz",
  },
  {
    key: "bektache",
    fullName: "Dr. Djamel Bektache",
    academicTitle: "Associate Professor",
    affiliation: "University of Souk Ahras",
    country: "Algeria",
    topic: "Building Research Capacity Through Regional Computer Science Programs",
    biography:
      "Associate professor in the Department of Computer Science at the University of Souk Ahras and listed head of department within the Faculty of Science and Technology.",
    photoUrl: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=900&q=80",
    email: "speaker-bektache@iscp2026.dz",
  },
  {
    key: "braouna",
    fullName: "Dr. Abdelkader Braouna",
    academicTitle: "Associate Professor",
    affiliation: "University of Souk Ahras",
    country: "Algeria",
    topic: "Web and Artificial Intelligence Methods for Public-Value Services",
    biography:
      "Associate professor listed by the University of Souk Ahras computer science department as scientific committee president and doctorate speciality lead for artificial intelligence.",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
    email: "speaker-braouna@iscp2026.dz",
  },
];

export const sessionSeeds = [
  {
    sessionTitle: "Opening Keynote: Trustworthy Artificial Intelligence for Algerian Research Platforms",
    themeKey: "ai",
    speakerKey: "habiba",
    startsAt: new Date("2026-11-12T09:00:00.000Z"),
    endsAt: new Date("2026-11-12T10:00:00.000Z"),
    room: "Main Hall",
    description: "Keynote session on AI governance, data mining, multi-agent systems, and practical trust in academic digital services.",
  },
  {
    sessionTitle: "Solar Photovoltaic/Thermal Systems for North African Campuses",
    themeKey: "energy",
    speakerKey: "slimani",
    startsAt: new Date("2026-11-12T10:30:00.000Z"),
    endsAt: new Date("2026-11-12T11:30:00.000Z"),
    room: "Room B2",
    description: "Technical session on combined solar systems, energy conversion, and heat-transfer research for sustainable facilities.",
  },
  {
    sessionTitle: "From Computer Science Departments to National Innovation Capacity",
    themeKey: "data",
    speakerKey: "bektache",
    startsAt: new Date("2026-11-13T13:30:00.000Z"),
    endsAt: new Date("2026-11-13T14:30:00.000Z"),
    room: "Room C1",
    description: "Panel on doctoral training, regional research teams, and the role of universities in Algeria's digital transition.",
  },
  {
    sessionTitle: "Web and Artificial Intelligence Methods for Public-Value Services",
    themeKey: "ai",
    speakerKey: "braouna",
    startsAt: new Date("2026-11-14T11:00:00.000Z"),
    endsAt: new Date("2026-11-14T12:00:00.000Z"),
    room: "Innovation Lab",
    description: "Workshop on web intelligence, AI methods, and doctoral research applications for public-value services.",
  },
];

export const participantSeeds = [
  {
    fullName: "Amina Belhadj",
    email: "amina.belhadj@usthb.dz",
    phone: "+213555000101",
    affiliation: "USTHB",
    country: "Algeria",
    participantType: "STUDENT",
  },
  {
    fullName: "Youssef Mansouri",
    email: "youssef.mansouri@univ-oran1.dz",
    phone: "+213555000202",
    affiliation: "University of Oran",
    country: "Algeria",
    participantType: "RESEARCHER",
  },
  {
    fullName: "Nadia Ait Amar",
    email: "nadia.aitamar@univ-oran1.dz",
    phone: "+216555000303",
    affiliation: "University of Oran 1 Ahmed Ben Bella",
    country: "Algeria",
    participantType: "PROFESSOR",
  },
];

export const registrationSeeds = [
  {
    participantEmail: "amina.belhadj@usthb.dz",
    registrationStatus: "REGISTERED",
    attendanceConfirmed: false,
    notes: "Attending as a graduate student presenter.",
    registeredAt: new Date("2026-10-25T09:15:00.000Z"),
  },
  {
    participantEmail: "youssef.mansouri@univ-oran1.dz",
    registrationStatus: "CONFIRMED",
    attendanceConfirmed: true,
    notes: "Confirmed for conference attendance and certificate generation.",
    registeredAt: new Date("2026-10-26T10:45:00.000Z"),
  },
  {
    participantEmail: "nadia.aitamar@univ-oran1.dz",
    registrationStatus: "CONFIRMED",
    attendanceConfirmed: true,
    notes: "Invited academic participant with confirmed attendance.",
    registeredAt: new Date("2026-10-27T14:20:00.000Z"),
  },
];

export const submissionSeeds = [
  {
    paperTitle: "A Practical Framework for Explainable Academic AI Assistants",
    themeKey: "ai",
    abstract:
      "This paper proposes an explainable AI framework for university-facing assistant systems with emphasis on transparency, trust, and operational accountability.",
    institution: "USTHB",
    country: "Algeria",
    status: "UNDER_REVIEW",
    reviewComment: "Assigned to reviewers for methodological assessment.",
    pdfUrl: "https://files.iscp2026.dz/submissions/explainable-academic-ai.pdf",
    submittedAt: new Date("2026-10-20T08:30:00.000Z"),
    authors: [
      {
        fullName: "Amina Belhadj",
        email: "amina.belhadj@usthb.dz",
        affiliation: "USTHB",
        country: "Algeria",
        authorOrder: 1,
        isCorresponding: true,
      },
      {
        fullName: "Samir Kaci",
        email: "samir.kaci@usthb.dz",
        affiliation: "USTHB",
        country: "Algeria",
        authorOrder: 2,
        isCorresponding: false,
      },
    ],
  },
  {
    paperTitle: "Predictive Models for Hospital Resource Allocation",
    themeKey: "data",
    abstract:
      "The study evaluates forecasting techniques for hospital demand planning and resource allocation using interpretable feature engineering and validation pipelines.",
    institution: "University of Oran",
    country: "Algeria",
    status: "ACCEPTED",
    reviewComment: "Accepted after minor revisions.",
    pdfUrl: "https://files.iscp2026.dz/submissions/hospital-resource-allocation.pdf",
    submittedAt: new Date("2026-10-21T11:00:00.000Z"),
    authors: [
      {
        fullName: "Youssef Mansouri",
        email: "youssef.mansouri@univ-oran1.dz",
        affiliation: "University of Oran",
        country: "Algeria",
        authorOrder: 1,
        isCorresponding: true,
      },
      {
        fullName: "Nadia Ait Amar",
        email: "nadia.aitamar@univ-oran1.dz",
        affiliation: "University of Oran 1 Ahmed Ben Bella",
        country: "Algeria",
        authorOrder: 2,
        isCorresponding: false,
      },
    ],
  },
];

export const certificateSeeds = [
  {
    participantEmail: "youssef.mansouri@univ-oran1.dz",
    certificateType: "PARTICIPANT",
    issueDate: new Date("2026-11-14T15:45:00.000Z"),
    status: "ISSUED",
    pdfUrl: "https://files.iscp2026.dz/certificates/youssef-mansouri.pdf",
  },
  {
    participantEmail: "nadia.aitamar@univ-oran1.dz",
    certificateType: "PARTICIPANT",
    issueDate: new Date("2026-11-14T16:00:00.000Z"),
    status: "ISSUED",
    pdfUrl: "https://files.iscp2026.dz/certificates/nadia-aitamar.pdf",
  },
];
