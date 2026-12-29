import { readFileSync } from "node:fs";

const path = "public/dev/data/members.json";
const payload = JSON.parse(readFileSync(path, "utf8"));

if (!payload || !Array.isArray(payload.members)) {
  throw new Error(`${path}: atteso un oggetto con array "members"`);
}

const allowedDepartments = new Set(["management", "elettrica", "meccanica"]);
const allowedUnits = new Set([
  "management", "marketing-comunicazione", "professori", "powertrain",
  "safety_wiring", "control_system", "unassigned", "vehicle_dynamics",
  "aerodynamics", "mechanical_design"
]);

const errors = [];
payload.members.forEach((member, index) => {
  const label = `members[${index}]`;
  if (!member || typeof member !== "object") errors.push(`${label}: record non valido`);
  if (!String(member.name || "").trim()) errors.push(`${label}: nome mancante`);
  if (!allowedDepartments.has(member.dept)) errors.push(`${label}: dept non valido (${member.dept})`);
  if (!allowedUnits.has(member.unit)) errors.push(`${label}: unit non valido (${member.unit})`);
  if (member.visible !== undefined && typeof member.visible !== "boolean") errors.push(`${label}: visible deve essere boolean`);
  if (member.order !== undefined && typeof member.order !== "number") errors.push(`${label}: order deve essere numerico`);
});

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`OK: ${payload.members.length} record membri validati.`);
