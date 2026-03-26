import fs from "fs";
import path from "path";

const KNOWLEDGE_DIR = path.join(__dirname, "../../knowledge");

export function loadKnowledge(): string {
  if (!fs.existsSync(KNOWLEDGE_DIR)) {
    return "";
  }

  const files = fs
    .readdirSync(KNOWLEDGE_DIR)
    .filter((f) => f.endsWith(".md") || f.endsWith(".txt"))
    .sort();

  const sections: string[] = [];

  for (const file of files) {
    const content = fs.readFileSync(path.join(KNOWLEDGE_DIR, file), "utf-8").trim();
    if (content) {
      sections.push(`--- ${file} ---\n${content}`);
    }
  }

  return sections.join("\n\n");
}
