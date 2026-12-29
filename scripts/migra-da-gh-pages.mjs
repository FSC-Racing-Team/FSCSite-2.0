// Copia in public/ i membri e le foto PIÙ RECENTI da gh-pages. Sola lettura su GitHub.
// Da eseguire subito prima del passaggio a main (non dopo: sovrascriverebbe il JSON).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RAW = "https://raw.githubusercontent.com/FSC-Racing-Team/FSCSite-2.0/gh-pages/";

async function download(path) {
  const response = await fetch(encodeURI(RAW + path));
  if (!response.ok) return null;
  return Buffer.from(await response.arrayBuffer());
}

function save(path, data) {
  mkdirSync(dirname(`public/${path}`), { recursive: true });
  writeFileSync(`public/${path}`, data);
}

const json = await download("dev/data/members.json");
if (!json) throw new Error("members.json non scaricato: nessun file modificato.");
const { members } = JSON.parse(json.toString("utf8"));

for (const { name, photo } of members) {
  if (!photo?.startsWith("/dev/assets/uploads/")) continue;
  const data = await download(photo.slice(1));
  if (data) save(photo.slice(1), data);
  else console.warn(`Foto non trovata online: ${name} (${photo})`);
}
save("dev/data/members.json", json);
console.log(`Copiati ${members.length} membri da gh-pages.`);
