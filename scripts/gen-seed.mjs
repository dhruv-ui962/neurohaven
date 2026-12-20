// Generates supabase/02_seed.sql with demo families and spaces. Run: node scripts/gen-seed.mjs
import { writeFileSync } from "node:fs";

let s = 42;
const rnd = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);
const pick = (a) => a[Math.floor(rnd() * a.length)];
const pickN = (a, n) => [...a].sort(() => rnd() - 0.5).slice(0, n);
const q = (v) => (v == null ? "null" : `'${String(v).replace(/'/g, "''")}'`);
const arr = (a) => `array[${a.map(q).join(",")}]::text[]`;

const hoods = [
  ["Indiranagar", 12.9719, 77.6412], ["Koramangala", 12.9352, 77.6245], ["HSR Layout", 12.9116, 77.6474],
  ["Jayanagar", 12.9308, 77.5838], ["Whitefield", 12.9698, 77.75], ["Malleshwaram", 13.0035, 77.571],
  ["JP Nagar", 12.9063, 77.5857], ["Hebbal", 13.0358, 77.597], ["BTM Layout", 12.9166, 77.6101],
  ["Marathahalli", 12.9591, 77.6974],
];
const parents = ["Priya", "Arjun", "Meera", "Rahul", "Ananya", "Vikram", "Kavya", "Sameer", "Fatima", "Rohan",
  "Lakshmi", "Daniel", "Sneha", "Karthik", "Aisha", "Nikhil", "Divya", "Joseph", "Pooja", "Imran",
  "Shreya", "Aditya", "Neha", "Suresh", "Zara", "Manoj", "Ritu", "Thomas", "Deepa", "Farhan"];
const kids = ["Aarav", "Diya", "Kabir", "Ira", "Vihaan", "Myra", "Reyansh", "Anika", "Advik", "Saanvi", "Ayaan",
  "Kiara", "Dhruv", "Tara", "Arnav", "Zoya", "Ishaan", "Navya", "Rudra", "Aditi", "Neel", "Riya", "Om", "Sara",
  "Yash", "Mira", "Veer", "Pihu", "Krish", "Ahana", "Ved", "Inaya"];
const interests = ["Lego & building", "Trains & vehicles", "Dinosaurs", "Animals", "Water play", "Drawing & art",
  "Music", "Puzzles", "Space & planets", "Swinging & climbing", "Sand & slime", "Video games", "Books & stories",
  "Numbers & letters"];
const avoid = ["Loud sudden noises", "Bright lights", "Crowds", "Being touched", "Strong smells", "Unstructured time",
  "Waiting / queues"];
const comms = ["Speaks fluently", "Speaks fluently", "Few words", "Non-speaking / uses AAC", "Signs or gestures"];
const bios = [
  "We love slow mornings and finding places where nobody stares at a meltdown.",
  "Looking for families who get it. Happy to host or travel.",
  "Weekend playdates are our thing. Short and calm works best for us.",
  "New to the city and would love to find our people.",
  "My kid lights up around other kids who share their obsessions.",
  "We do best with a plan and a quiet corner nearby.",
  "Big fans of parks early in the morning before the crowds.",
  "Parent of two, always up for chai while the kids play.",
];

let sql = "-- Demo data for NeuroHaven. Run after 01_schema.sql.\n\n";
sql += "delete from families where is_demo;\ndelete from spaces;\n\n";

let k = 0;
parents.forEach((p, i) => {
  const [hood, lat, lng] = pick(hoods);
  const verification = rnd() < 0.75 ? "verified" : "community";
  sql += `with f as (insert into families (parent_name, neighbourhood, lat, lng, bio, verification, is_demo) values (${q(p)}, ${q(hood)}, ${(lat + (rnd() - 0.5) * 0.02).toFixed(5)}, ${(lng + (rnd() - 0.5) * 0.02).toFixed(5)}, ${q(pick(bios))}, ${q(verification)}, true) returning id)\n`;
  const n = rnd() < 0.15 ? 2 : 1;
  const rows = [];
  for (let c = 0; c < n; c++) {
    const noise = 1 + Math.floor(rnd() * 4);
    rows.push(`((select id from f), ${q(kids[k++ % kids.length])}, ${3 + Math.floor(rnd() * 9)}, ${noise}, ${Math.max(1, Math.min(5, noise + Math.floor(rnd() * 3) - 1))}, ${arr(pickN(interests, 2 + Math.floor(rnd() * 3)))}, ${q(pick(comms))}, ${arr(pickN(avoid, 1 + Math.floor(rnd() * 2)))})`);
  }
  sql += `insert into children (family_id, first_name, age, noise_tolerance, crowd_tolerance, interests, communication, avoid) values\n  ${rows.join(",\n  ")};\n\n`;
});

const spaces = [
  ["The Quiet Room at Sunbeam Therapy", "Sunbeam Child Therapy Centre", "Indiranagar", 900, 10, "An occupational therapy room that's free on evenings and weekends. Swings, crash mats, a ball pit and a dimmable light panel.", 1, "adjustable", true, true, true, 4.9],
  ["Garden Studio, Koramangala", "Anjali R.", "Koramangala", 600, 12, "A private fenced garden with a covered studio. Sandpit, water table and lots of shade. No other bookings at the same time.", 2, "natural", true, true, false, 4.7],
  ["SensoryNest Play Lab", "SensoryNest", "HSR Layout", 1200, 15, "Purpose-built sensory play space with a bubble tube, fibre-optic lights, a soft-play area and a calm-down tent.", 2, "dim", true, true, true, 4.8],
  ["Community Hall B, Jayanagar", "Jayanagar Residents' Association", "Jayanagar", 400, 25, "A big, plain hall with mats and a piano. Echoes a little, so it's better for kids who like to run around.", 4, "natural", false, false, false, 4.2],
  ["Little Makers Art Room", "Little Makers", "Whitefield", 700, 8, "A calm art studio with washable everything. Clay, paints and a big window seat for a break.", 2, "natural", true, false, true, 4.6],
  ["Rooftop Garden, Malleshwaram", "Suresh & Family", "Malleshwaram", 500, 10, "A shaded rooftop with high railings, potted plants, a swing seat and a view of the trees. Best in the mornings.", 1, "natural", true, true, false, 4.5],
  ["Splash & Calm Pool Room", "AquaKids Swim School", "JP Nagar", 1500, 8, "A warm, shallow indoor pool booked privately. Lifeguard included. Lights can be dimmed and music turned off.", 3, "adjustable", false, true, true, 4.8],
  ["Lego Library Corner", "BrickHouse Café", "Hebbal", 450, 6, "A back room at a quiet café with thousands of Lego bricks, beanbags and a door that closes.", 2, "dim", true, false, true, 4.4],
  ["Trampoline Park Private Hour", "BounceZone", "Marathahalli", 2000, 20, "The whole trampoline park, just for your group, before opening. Music off on request. Energetic and fun.", 5, "natural", false, true, false, 4.3],
  ["Story Room at Pages Library", "Pages Community Library", "BTM Layout", 350, 12, "A carpeted reading room with cushions, puppets and a small stage. Very quiet building.", 1, "adjustable", true, false, false, 4.6],
];
const coords = Object.fromEntries(hoods.map(([h, la, ln]) => [h, [la, ln]]));
sql += "insert into spaces (name, host_name, neighbourhood, lat, lng, price_per_hour, capacity, description, noise_level, lighting, quiet_corner, fenced, sensory_tools, rating) values\n";
sql += spaces
  .map(([n, h, hood, price, cap, d, noise, light, qc, fe, st, r]) => {
    const [la, ln] = coords[hood];
    return `  (${q(n)}, ${q(h)}, ${q(hood)}, ${la}, ${ln}, ${price}, ${cap}, ${q(d)}, ${noise}, ${q(light)}, ${qc}, ${fe}, ${st}, ${r})`;
  })
  .join(",\n");
sql += ";\n";

writeFileSync(new URL("../supabase/02_seed.sql", import.meta.url), sql);
console.log("wrote supabase/02_seed.sql");
