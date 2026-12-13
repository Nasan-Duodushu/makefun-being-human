// Being human, reviewed like shipped hardware with a failing battery.
// One sentence, under 25 words, star rating closing the review.
import { writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

type Review = { text: string; words: number };

const review: Review = {
  text: "Stunning graphics, dreadful battery: eight hours offline nightly and I still reboot with error messages. ★★☆☆☆",
  words: 0,
};
review.words = review.text.split(/\s+/).length;
if (review.words > 25) throw new Error(`too many words: ${review.words}`);

const dir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(dir, { recursive: true });
writeFileSync(resolve(dir, "entry.txt"), review.text + "\n", "utf8");
console.log(review.words, "words");
