import { ProfileDetails, SkillCard, Experience, Metric, OrchestraSection } from "./types";

export const DEFAULT_PROFILE: ProfileDetails = {
  name: "Giuseppe Deiana",
  title: "Restaurant Manager & Hospitality Director",
  subtitle: "Orchestrating Flawless Dining Experiences",
  location: "Italy - Canada - Sweden",
  email: "giuseppedeiana.info@gmail.com",
  phone: "+44 7700 900077",
  linkedin: "https://linkedin.com/in/giuseppedeiana",
  bio: "A highly accomplished Hospitality Leader supported by an MBA and a formal background in coaching, counseling, and facilitation. I bring a unique blend of strategic business acumen and psychological insight to high-caliber culinary teams. Specialized in turning high-pressure environments into seamless, high-revenue performances where operations run flawlessly and guest satisfaction is the ultimate masterpiece.",
  conductorManifesto: "A restaurant is not just a room with food—it is a live theater. The team is the orchestra, each specialist holding an instrument of taste and hospitality. As their Conductor, I don't play the instruments myself, but I dictate the rhythm, cue the entrances, and guide the tempo. In front of me, the staff plays in complete synchrony. Behind me, the public sits, enjoying a seamless sensory symphony where every taste, scent, and gesture is in absolute harmony."
};

export const DEFAULT_SKILLS: SkillCard[] = [
  {
    id: "lead-1",
    category: "leadership",
    title: "Strategic Team Leadership (MBA)",
    description: "Combining MBA-backed operational strategies with empathetic direction to unify teams under a shared vision.",
    details: [
      "Applied advanced business administration principles to align daily operations with financial goals",
      "Fostered high-energy, collaborative cultures with 35+ personnel through expert facilitation",
      "Instilled rigorous brand standards, leading to 98% service compliance scores"
    ]
  },
  {
    id: "coach-1",
    category: "coaching",
    title: "Coaching, Facilitation & Counseling",
    description: "Leveraging formal counseling and facilitation techniques to develop individual talent and team emotional intelligence.",
    details: [
      "Designed and facilitated bespoke premium service training modules using active counseling methods",
      "Mentored 6 junior supervisors into assistant manager roles through guided growth",
      "Implemented psychological frameworks for conflict resolution and high-stress crowd management"
    ]
  },
  {
    id: "ops-1",
    category: "operations",
    title: "Operational Orchestration",
    description: "Maximizing peak floor efficiency and synchronizing back-of-house operations.",
    details: [
      "Optimized reservations flow to increase seat turnover by 18%",
      "Structured labor schedules reducing overtime costs by 12%",
      "Engineered clean stock systems, minimizing luxury ingredient waste"
    ]
  },
  {
    id: "guest-1",
    category: "guest",
    title: "Guest Experience & Recovery",
    description: "Creating a loyal customer base through meticulous attention and personalized touchpoints.",
    details: [
      "Personally managed high-profile VIP guests and private events",
      "Designed seamless recovery strategies, turning critical issues into positive reviews",
      "Analyzed customer feedback to consistently improve service scores"
    ]
  }
];

export const DEFAULT_EXPERIENCES: Experience[] = [
  {
    id: "exp-1",
    role: "General Manager / Elite Dining Director",
    company: "The Symphony Bistro & Lounge",
    period: "2023 - Present",
    description: "Directing all daily operations of a premium, multi-level fine dining restaurant and high-volume cocktail room, generating £4.2M in annual revenue.",
    highlights: [
      "Orchestrated a team of 42 employees across kitchen, bar, and floor",
      "Optimized the average table turn-time during peak weekend rushes by 15 mins without compromising standard",
      "Achieved a consistent 4.8-star TripAdvisor and Google rating"
    ]
  },
  {
    id: "exp-2",
    role: "Restaurant General Manager",
    company: "Cadence Fine Foods & Brasserie",
    period: "2020 - 2023",
    description: "Headed front-of-house service and cross-departmental operations in a busy, upscale metropolitan restaurant.",
    highlights: [
      "Coached and upskilled 28 team members on advanced wine-pairing and suggestive selling",
      "Reduced labor cost percentage from 31% to 26.5% through smart automated scheduling",
      "Maintained a 94% retention rate among service staff during industry-wide shortages"
    ]
  },
  {
    id: "exp-3",
    role: "Assistant General Manager & Head Sommelier",
    company: "Harmonious Hospitality Group",
    period: "2017 - 2020",
    description: "Supervised floor teams and wine cellar operations, assisting with supplier negotiations and private event execution.",
    highlights: [
      "Successfully coordinated over 120 premium private banquets and corporate galas",
      "Directly coached the service team on bespoke wine service protocols, boosting average check size by 14%"
    ]
  }
];

export const DEFAULT_METRICS: Metric[] = [
  {
    id: "met-1",
    label: "Peak Floor Efficiency",
    value: "96%",
    description: "Optimal capacity seating and seamless table turnover during rush hours."
  },
  {
    id: "met-2",
    label: "FOH/BOH Synergy Rating",
    value: "10/10",
    description: "Frictionless ticket pacing, communication, and mutual respect."
  },
  {
    id: "met-3",
    label: "Staff Retention Rate",
    value: "92%",
    description: "Result of hands-on coaching, supportive leadership, and clear paths."
  },
  {
    id: "met-4",
    label: "Positive Guest Reviews",
    value: "98.4%",
    description: "Direct rating of service charisma, prompt delivery, and attentiveness."
  }
];

export const ORCHESTRA_SECTIONS: OrchestraSection[] = [
  {
    id: "front",
    name: "Front of House (The Strings)",
    role: "Melody & Direct Engagement",
    analogy: "They sit right in front of the conductor. Every smile, posture, and word is a string vibrating. They establish the mood, welcome the guests, and play the delicate melody of direct customer engagement.",
    managerAction: "I cue them with pre-service briefings, adjust floor pacing on the fly, and coach them in reading guest body language. I am visible, supportive, and guide their focus.",
    result: "Warm, prompt, elegant interactions that make guests feel highly valued and immediately relaxed."
  },
  {
    id: "back",
    name: "Kitchen & Expo (The Brass & Drums)",
    role: "Rhythm & Power Engine",
    analogy: "Hidden but powerful, setting the absolute timing and temperature of the service. Without their steady, powerful heartbeat, the dining melody collapses in delays or raw notes.",
    managerAction: "I stand at the pass (the expo station), acting as the central synthesizer. I relay tickets, manage dish-timing, calm hot tempers, and protect food quality.",
    result: "A synchronized culinary flow where hot dishes arrive exactly when the guest's glass is ready, paced beautifully."
  },
  {
    id: "audience",
    name: "The Guests (The Concert Hall)",
    role: "The Responsive Audience",
    analogy: "They sit behind the conductor. They don't see my face, but they see and hear the harmony of my team. They absorb the food, the drink, the lighting, the atmosphere.",
    managerAction: "I scan the room continuously, touching tables, anticipating silent requests, and orchestrating instant service recoveries when a note is slightly out of tune.",
    result: "A sensory masterclass. Savoring the best food and service, transformed into a standing ovation—and a return booking."
  }
];
