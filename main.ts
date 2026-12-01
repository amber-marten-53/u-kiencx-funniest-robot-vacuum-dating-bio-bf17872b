import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const bio = "Robot vacuum. My ex found another woman's hair in my brush. Apparently 'I was working' is what they all say.";

// Default to the competition's artifact directory; a local path can be supplied.
const outputDirectory = process.argv[2] ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), bio, "utf8");
