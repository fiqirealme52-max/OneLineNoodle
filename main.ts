import { mkdirSync, writeFileSync } from "node:fs";

// Pan-tossing is the trick: like pasta mantecatura, the starchy water
// emulsifies the seasoning, sesame oil and butter into a glossy sauce that
// clings to every strand, instead of a thin soup the noodles just swim in.
// The entry: one sentence naming the single best real-world upgrade that
// turns a packet of instant noodles into a restaurant-grade bowl.
const ENTRY =
  "Drain the noodles, then toss them in a hot pan with the seasoning, toasted sesame oil and a knob of butter until the broth turns glossy and coats every strand.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
