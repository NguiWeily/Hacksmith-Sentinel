import axios from "axios";

const SAFE_PAYLOADS = [
  { name: "quote", body: '"' },
  { name: "long", body: "A".repeat(1024) },
  { name: "xmlchars", body: "<tag>&"'</tag>" },
  { name: "emoji", body: "😀🚀" }
];

export async function runDynamic(rootPath, store) {
  // For safety, dynamic checks are no-op unless endpoints supplied.
  return [];
}
