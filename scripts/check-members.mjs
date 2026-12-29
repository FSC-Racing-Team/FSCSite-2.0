import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync("public/dev/data/members.json", "utf8"));
const sections = ["management", "marketing-comunicazione", "professori", "powertrain", "safety_wiring",
  "control_system", "vehicle_dynamics", "mechanical_design", "aerodynamics", "unassigned"];
const errors = [];
let total = 0;
for (const [section, people] of Object.entries(data)) {
  if (!sections.includes(section) || !Array.isArray(people)) errors.push(`${section}: sezione non valida (vecchia scheda del CMS o dati da raggruppare)`);
  else for (const [index, person] of people.entries()) {
    total++;
    if (!String(person?.name ?? "").trim()) errors.push(`${section}[${index}]: nome mancante`);
  }
}
if (!total) errors.push("nessun membro");
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`OK: ${total} membri.`);
