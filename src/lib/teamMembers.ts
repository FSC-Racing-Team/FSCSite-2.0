export type TeamDepartment =
  | "electric-powertrain"
  | "electric-safety"
  | "electric-control"
  | "mech-vd"
  | "mech-design"
  | "mech-aero"
  | "management"
  | "marketing-comunicazione"
  | "professori";

export type TeamCardSize = "lead" | "standard";

export interface TeamMember {
  id: string;
  department: TeamDepartment;
  name: string;
  role: string;
  imageUrl: string;
  github: string;
  linkedinUrl: string;
  cardSize: TeamCardSize;
  order?: number;
}

interface DecapMemberRaw {
  name?: string;
  role?: string;
  bio?: string;
  linkedin?: string;
  special?: boolean;
  photo?: string;
  visible?: boolean;
  order?: number;
}

const BASE_URL = import.meta.env.BASE_URL;

function normalizePublicUrl(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) {
    return "";
  }

  if (/^(?:[a-z]+:)?\/\//i.test(trimmed) || trimmed.startsWith("data:") || trimmed.startsWith("blob:")) {
    return trimmed;
  }

  if (trimmed.startsWith(BASE_URL)) {
    return trimmed;
  }

  const baseNoTrailingSlash = BASE_URL.replace(/\/+$/, "");
  if (baseNoTrailingSlash && trimmed.startsWith(`${baseNoTrailingSlash}/`)) {
    return trimmed;
  }

  return `${BASE_URL}${trimmed.replace(/^\/+/, "")}`;
}

// Sezione del CMS -> pagina del sito. "unassigned" non compare sul sito.
const SECTIONS: Record<string, TeamDepartment> = {
  management: "management",
  "marketing-comunicazione": "marketing-comunicazione",
  professori: "professori",
  powertrain: "electric-powertrain",
  safety_wiring: "electric-safety",
  control_system: "electric-control",
  vehicle_dynamics: "mech-vd",
  mechanical_design: "mech-design",
  aerodynamics: "mech-aero"
};

function toTeamMember(raw: DecapMemberRaw, department: TeamDepartment, index: number): TeamMember | null {
  const name = (raw.name || "").trim();
  const role = (raw.role || "").trim();
  if (!name) {
    return null;
  }

  return {
    id: `${department}-${index}`,
    department,
    name,
    role,
    imageUrl: normalizePublicUrl(raw.photo || ""),
    github: "",
    linkedinUrl: (raw.linkedin || "").trim(),
    cardSize: raw.special ? "lead" : "standard",
    order: typeof raw.order === "number" ? raw.order : 0
  };
}

// Unica fonte dei membri: il JSON gestito dal CMS. Nessuna copia nel browser.
export async function loadMembers(): Promise<TeamMember[]> {
  const response = await fetch(`${BASE_URL}dev/data/members.json?t=${Date.now()}`, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`members.json: HTTP ${response.status}`);
  }

  const payload = (await response.json()) as Record<string, DecapMemberRaw[] | undefined>;
  return Object.entries(SECTIONS).flatMap(([section, department]) =>
    (payload[section] ?? [])
      .filter((member) => member.visible !== false)
      .map((member, index) => toTeamMember(member, department, index))
      .filter((member): member is TeamMember => Boolean(member))
  );
}
