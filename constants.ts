import { Service, Testimonial, TeamMember, Registrant, CoursePlan } from './types';

export const SERVICES: Service[] = [
  {
    id: 'conversation',
    title: 'French for Conversation',
    description: 'Master the art of fluidity. Focus on pronunciation, slang, and cultural nuances to speak like a local.',
    icon: 'MessageCircle',
    image: 'https://picsum.photos/id/1015/800/600',
    price: 299
  },
  {
    id: 'business',
    title: 'French for Business',
    description: 'Professional vocabulary, etiquette, and formal writing for the corporate world. Prepare for CPD certification.',
    icon: 'Briefcase',
    image: 'https://picsum.photos/id/1076/800/600',
    price: 499
  },
  {
    id: 'travel',
    title: 'French for Travel',
    description: 'Essential phrases and cultural tips for your next trip to Paris, Provence, or Quebec.',
    icon: 'Map',
    image: 'https://picsum.photos/id/1036/800/600',
    price: 199
  }
];

export const COURSE_PLANS: CoursePlan[] = [
  // A1 Levels
  {
    id: 'BE1',
    code: 'BE1',
    title: 'Beginner 1',
    cefr: 'A1',
    description: 'Reserved for students who have NEVER taken a French class before. Count to 100. Introduce yourself and give personal information. Use verbs avoir and être. Spell in French. Talk about days/months. Foundation.',
    price: 400,
    duration: '24h / session'
  },
  {
    id: 'BE2',
    code: 'BE2',
    title: 'Beginner 2',
    cefr: 'A1',
    description: 'Express likes and dislikes. Talk briefly about where you live. Reserve a room. Give/understand directions. Negation (ne...pas). Conjugate irregular verbs. Use articles and pronouns. Describe someone in detail.',
    price: 400,
    duration: '24h / session'
  },
  {
    id: 'BE3',
    code: 'BE3',
    title: 'Beginner 3',
    cefr: 'A1',
    description: 'Use passé composé (past tense). Talk about family and daily routine. Ask for opening/closing times. Ask questions. Extend and accept invitations. Use the impératif. Recent past and close future.',
    price: 400,
    duration: '24h / session'
  },
  // A2 Levels
  {
    id: 'BE4',
    code: 'BE4',
    title: 'Beginner 4',
    cefr: 'A2',
    description: 'Express feelings. Describe and characterize a location. Use relative pronouns qui and que. Talk about weather. Understand travel schedules. Dates and prepositions. Give advice.',
    price: 400,
    duration: '24h / session'
  },
  {
    id: 'BE5',
    code: 'BE5',
    title: 'Beginner 5',
    cefr: 'A2',
    description: 'Order at a restaurant and express opinions on meals. Talk about clothes and judge looks. Shop for groceries. Reserve tickets. Childhood memories (Imparfait). Compare past/present. Comparatives.',
    price: 400,
    duration: '24h / session'
  },
  {
    id: 'IN1',
    code: 'IN1',
    title: 'Intermediate 1',
    cefr: 'A2',
    description: 'Use the subjonctif for obligation. Use imparfait and passé composé to talk about past events. Organize a trip abroad. Administrative procedures. Talk about feelings, emotions, and experiences.',
    price: 400,
    duration: '24h / session'
  },
  {
    id: 'IN2',
    code: 'IN2',
    title: 'Intermediate 2',
    cefr: 'A2',
    description: 'Use pronouns où, dont, celui, celle... Comparative study and superlatives. Emphasis (ce qui/ce que). Summary of events. Job offers and applications. Professional experience. Conditionnel for wishes/advice.',
    price: 400,
    duration: '24h / session'
  },
  // B1 Levels (IN3 is A2-B1, putting in B1 group for simplicity or both)
  {
    id: 'IN3',
    code: 'IN3',
    title: 'Intermediate 3',
    cefr: 'B1',
    description: 'Talk about films/reviews. Leisure activities. Identify causes. Pronouns y and en. Conditional for hypothetical situations. Goals, causes, and consequences. Explain motivation and justify choices.',
    price: 400,
    duration: '24h / session'
  },
  {
    id: 'AV1',
    code: 'AV1',
    title: 'Advanced 1',
    cefr: 'B1',
    description: 'Fine-tuning indicative vs subjunctive. Review pronouns. Express comparative descriptions. Indirect speech with correct tenses. Personality suggestions. Negotiate prices. Write complaint emails.',
    price: 400,
    duration: '24h / session'
  },
  {
    id: 'AV2',
    code: 'AV2',
    title: 'Advanced 2',
    cefr: 'B1',
    description: 'Refining various past tenses. Express opposition, concession, cause/consequence. Talk about unconfirmed events. Interview experiences. Understand newspaper headlines. Narrative style.',
    price: 400,
    duration: '24h / session'
  },
  // B2 Levels
  {
    id: 'EX1',
    code: 'Expert 1',
    title: 'Expert 1',
    cefr: 'B2',
    description: 'Review past tenses/ordering events. Subjunctive vs Indicative (certainty/doubt). Vocabulary for feelings and medical symptoms. Cultural points: family relations and language levels.',
    price: 400,
    duration: '24h / session'
  },
  {
    id: 'EX2',
    code: 'Expert 2',
    title: 'Expert 2',
    cefr: 'B2',
    description: 'Passive voice. Complex pronouns. Cause, consequence, and related ideas. Urban vs rural living vocabulary. Forms of education. Modern architecture, rental contracts, and continuing education.',
    price: 400,
    duration: '24h / session'
  },
  {
    id: 'EX4',
    code: 'Expert 4',
    title: 'Expert 4',
    cefr: 'B2',
    description: 'Pronouns and terms for emphasis. Logical connectors for cause/consequence/hypothesis. Political debate and disagreement vocabulary. Homonyms and antonyms.',
    price: 400,
    duration: '24h / session'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'Marketing Director',
    content: 'FrenchCercle helped me secure a partnership with a Parisian firm. The Business French course is world-class.',
    rating: 5
  },
  {
    id: '2',
    name: 'Michael Ross',
    role: 'Travel Enthusiast',
    content: 'The online Zoom classes were incredibly convenient. I went from A1 to B1 in just 6 months.',
    rating: 5
  },
  {
    id: '3',
    name: 'Elodie Martin',
    role: 'Student',
    content: 'The placement test was spot on. The teachers are native speakers and very patient. Highly recommended!',
    rating: 4
  }
];

export const LEVELS = [
  {
    code: 'A1',
    title: 'Beginner',
    desc: 'Can understand and use familiar everyday expressions and very basic phrases.'
  },
  {
    code: 'A2',
    title: 'Elementary',
    desc: 'Can understand sentences and frequently used expressions related to areas of most immediate relevance.'
  },
  {
    code: 'B1',
    title: 'Intermediate',
    desc: 'Can deal with most situations likely to arise whilst travelling in an area where the language is spoken.'
  },
  {
    code: 'B2',
    title: 'Upper Intermediate',
    desc: 'Can interact with a degree of fluency and spontaneity that makes regular interaction with native speakers quite possible.'
  }
];

export const TEAM: TeamMember[] = [
  {
    id: '1',
    name: 'Clémence Dubois',
    role: 'Director & Lead Instructor',
    bio: 'With over 15 years of experience teaching French to diplomats and executives, Clémence founded FrenchCercle to bring a touch of Parisian excellence to American students.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '2',
    name: 'Jean-Pierre Laurent',
    role: 'Business French Specialist',
    bio: 'Former corporate trainer in La Défense, Jean-Pierre specializes in preparing professionals for the global market and CPD certifications.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '3',
    name: 'Sophie Moreau',
    role: 'Cultural Liaison & Conversation',
    bio: 'Sophie brings language to life through cinema, literature, and art history, making every conversation class an immersive cultural journey.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

export const MOCK_REGISTRANTS: Registrant[] = [
  {
    id: '101',
    firstName: 'James',
    lastName: 'Sullivan',
    email: 'james.s@example.com',
    courseInterest: 'Expert 1',
    level: 'B1',
    type: 'ZOOM',
    status: 'ENROLLED',
    date: '2024-03-15',
    amountPaid: 400,
    paymentMethod: 'CARD'
  },
  {
    id: '102',
    firstName: 'Maria',
    lastName: 'Garcia',
    email: 'm.garcia@example.com',
    courseInterest: 'BE1',
    level: 'A1',
    type: 'IN_PERSON',
    status: 'CONTACTED',
    date: '2024-03-18'
  },
  {
    id: '103',
    firstName: 'Robert',
    lastName: 'Chen',
    email: 'rob.chen@example.com',
    courseInterest: 'IN2',
    level: 'A2',
    type: 'ZOOM',
    status: 'PENDING',
    date: '2024-03-20'
  }
];