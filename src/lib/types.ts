export type Verification = "community" | "pending" | "verified";

export type Child = {
  id: string;
  family_id: string;
  first_name: string;
  age: number;
  noise_tolerance: number; // 1 = needs quiet, 5 = loves noise
  crowd_tolerance: number; // 1 = one friend at a time, 5 = big groups fine
  interests: string[];
  communication: string;
  avoid: string[];
  notes: string | null;
};

export type Family = {
  id: string;
  user_id: string | null;
  parent_name: string;
  neighbourhood: string | null;
  city: string;
  lat: number | null;
  lng: number | null;
  bio: string | null;
  verification: Verification;
  is_demo: boolean;
  can_share?: string[];
  want_to_learn?: string[];
  children?: Child[];
};

export type Space = {
  id: string;
  name: string;
  host_name: string;
  neighbourhood: string;
  city: string;
  lat: number;
  lng: number;
  price_per_hour: number;
  capacity: number;
  description: string;
  noise_level: number; // 1 = very quiet
  lighting: "dim" | "natural" | "adjustable";
  quiet_corner: boolean;
  fenced: boolean;
  sensory_tools: boolean;
  image_url: string | null;
  rating: number;
};

export const INTERESTS = [
  "Lego & building",
  "Trains & vehicles",
  "Dinosaurs",
  "Animals",
  "Water play",
  "Drawing & art",
  "Music",
  "Puzzles",
  "Space & planets",
  "Swinging & climbing",
  "Sand & slime",
  "Video games",
  "Books & stories",
  "Numbers & letters",
];

export const AVOID = [
  "Loud sudden noises",
  "Bright lights",
  "Crowds",
  "Being touched",
  "Strong smells",
  "Unstructured time",
  "Waiting / queues",
];

export const COMMUNICATION = [
  "Speaks fluently",
  "Few words",
  "Non-speaking / uses AAC",
  "Signs or gestures",
];

export const PARENT_TOPICS = [
  "Managing meltdowns",
  "Sleep routines",
  "School & IEP support",
  "Therapies (OT, speech)",
  "Picky eating",
  "Screen time",
  "Siblings",
  "The diagnosis journey",
  "Self-care for parents",
  "Toilet training",
  "Communication & AAC",
  "Social skills",
];
