export const bookingUrl =
  "https://book-directonline.com/properties/mubungalowsboutiqueresort";

export type Room = {
  name: string;
  kind: "Bungalow" | "Villa";
  sleeps: number;
  bedrooms: number;
  image: string;
  description: string;
};

export const rooms: Room[] = [
  { name: "Melati", kind: "Bungalow", sleeps: 2, bedrooms: 1, image: "melati", description: "A private entrance bungalow with a queen-size bed, handcrafted details and a secluded garden setting." },
  { name: "Isha", kind: "Bungalow", sleeps: 3, bedrooms: 1, image: "isha", description: "A small private house above the cliff, with glass doors, a kitchen and wide ocean views." },
  { name: "Bintang", kind: "Bungalow", sleeps: 7, bedrooms: 3, image: "bintang", description: "Open-plan living near the restaurant, garden and pool, designed for families and longer stays." },
  { name: "Tenggiri", kind: "Bungalow", sleeps: 2, bedrooms: 1, image: "tenggiri", description: "A breezy summer-house feel with a private garden at the entrance of the resort." },
  { name: "Matahari", kind: "Bungalow", sleeps: 2, bedrooms: 1, image: "matahari", description: "A round thatched bungalow with an airy interior and a natural stone and bamboo bathroom." },
  { name: "Cliff", kind: "Bungalow", sleeps: 2, bedrooms: 1, image: "cliff", description: "Carved into the cliff with sweeping ocean views and a private sunbed deck below." },
  { name: "Bulan", kind: "Bungalow", sleeps: 4, bedrooms: 2, image: "bulan", description: "Two bedrooms and a spacious private bathroom with a double shower in a separate structure." },
  { name: "Pintu", kind: "Bungalow", sleeps: 4, bedrooms: 1, image: "pintu", description: "A charming bungalow with two double beds, a practical choice for families or friends." },
  { name: "Banyan Tree", kind: "Bungalow", sleeps: 4, bedrooms: 1, image: "banyan-tree", description: "A bright bungalow beside the banyan tree, overlooking the garden and pétanque court." },
  { name: "Pura", kind: "Bungalow", sleeps: 2, bedrooms: 1, image: "pura", description: "A peaceful retreat with an outdoor jungle shower and an additional private garden." },
  { name: "Mimpi", kind: "Bungalow", sleeps: 2, bedrooms: 1, image: "mimpi", description: "A calm treehouse above the yoga shala with a private deck, sunbeds and elevated views." },
  { name: "Sirena", kind: "Villa", sleeps: 6, bedrooms: 3, image: "sirena", description: "A private three-bedroom hideaway with an upstairs master bedroom and generous living spaces." },
  { name: "Lumba Lumba", kind: "Villa", sleeps: 8, bedrooms: 4, image: "lumba-lumba", description: "Four bedrooms and a 25-metre saltwater pool, ideal for families and groups of friends." },
  { name: "Kubu Luna", kind: "Villa", sleeps: 9, bedrooms: 4, image: "kubu-luna", description: "A spacious private villa 200 metres from the resort, balancing comfort and Balinese elegance." },
  { name: "Kubuku", kind: "Villa", sleeps: 12, bedrooms: 5, image: "kubuku", description: "MU’s largest private villa, set on extensive grounds 200 metres from the resort." },
  { name: "Kubu Manis", kind: "Villa", sleeps: 6, bedrooms: 3, image: "kubu-manis", description: "Three bedrooms, two bathrooms and a private saltwater pool in an intimate tropical setting." },
];

export const faqs = [
  { question: "What is included in the room rate?", answer: "Rates are per bungalow or villa per night and include breakfast. Additional guests are 480,000 Rp per night, including breakfast. A 21% government tax applies." },
  { question: "How do I confirm a booking?", answer: "Full payment is required within 48 hours of making your reservation. Use the booking link for live availability and current rates." },
  { question: "What is the cancellation policy?", answer: "Bookings cancelled more than 60 days before arrival are fully refundable. Cancellations within 60 days of arrival are non-refundable." },
  { question: "When can I check in and out?", answer: "Check-in is from 2:00 p.m. Check-out is by 12:00 noon." },
  { question: "Can you arrange airport pickup?", answer: "Yes. Airport pickup can be arranged with a driver for 350,000 Rp, subject to change. Contact MU before arrival." },
  { question: "Can day visitors use the restaurant and wellness spaces?", answer: "Yes. Abracadabra, the spa and yoga experiences welcome outside visitors as well as resort guests. Advance dining reservations are recommended." },
];

export const gallery = [
  { name: "gallery-1", alt: "Ocean-view sunbeds beneath Balinese decorations", shape: "wide" },
  { name: "gallery-2", alt: "Aerial view of MU’s cliffside pool", shape: "tall" },
  { name: "gallery-3", alt: "Thatched pavilion looking towards the ocean", shape: "tall" },
  { name: "gallery-4", alt: "Cliffside deck above Bingin’s waves", shape: "tall" },
  { name: "gallery-5", alt: "Open doorway framing a private pool", shape: "tall" },
  { name: "gallery-6", alt: "Tropical shadows on the resort grounds", shape: "wide" },
  { name: "gallery-7", alt: "Cliffside table prepared for dining", shape: "tall" },
  { name: "gallery-8", alt: "Warm sunset light inside a MU room", shape: "tall" },
];
