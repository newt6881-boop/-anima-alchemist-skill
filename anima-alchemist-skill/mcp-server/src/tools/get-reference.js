import { readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, "../..");

const refMap = {
  shakespeare: {
    archetypes: "references/shakespeare/archetypes.md",
    insults: "references/shakespeare/insults.md",
    soliloquies: "references/shakespeare/soliloquies.md",
  },
  freud: {
    "defense-mechanisms": "references/freud/defense-mechanisms.md",
    "psychosexual-stages": "references/freud/psychosexual-stages.md",
  },
  adler: {
    "birth-order": "references/adler/birth-order.md",
    "inferiority-complex": "references/adler/inferiority-complex.md",
  },
  jung: {
    "archetypes-catalog": "references/jung/archetypes-catalog.md",
    individuation: "references/jung/individuation.md",
  },
  templates: {
    "five-act-template": "templates/five-act-template.md",
    "character-psychoprofile": "templates/character-psychoprofile.md",
  },
};

export async function getReference(args) {
  const { category, topic } = args;

  const categoryMap = refMap[category];
  if (!categoryMap) {
    return {
      content: [
        {
          type: "text",
          text: `Error: Unknown category "${category}". Available: shakespeare, freud, adler, jung, templates`,
        },
      ],
      isError: true,
    };
  }

  const filePath = categoryMap[topic];
  if (!filePath) {
    return {
      content: [
        {
          type: "text",
          text: `Error: Unknown topic "${topic}" in category "${category}". Available: ${Object.keys(categoryMap).join(", ")}`,
        },
      ],
      isError: true,
    };
  }

  try {
    const content = readFileSync(join(rootDir, filePath), "utf-8");
    return {
      content: [
        {
          type: "text",
          text: `# 📚 ${category}/${topic}\n\n${content}`,
        },
      ],
    };
  } catch (error) {
    return {
      content: [
        {
          type: "text",
          text: `Error reading reference: ${error.message}`,
        },
      ],
      isError: true,
    };
  }
}
