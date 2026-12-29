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
  dept?: string;
  unit?: string;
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

function mapDepartmentFromDecap(raw: DecapMemberRaw): TeamDepartment | null {
  const dept = (raw.dept || "").toLowerCase().trim();
  const unit = (raw.unit || "").toLowerCase().trim();

  if (dept === "management") {
    if (unit === "marketing-comunicazione") {
      return "marketing-comunicazione";
    }
    if (unit === "professori") {
      return "professori";
    }
    return "management";
  }

  if (dept === "elettrica") {
    if (unit === "powertrain") {
      return "electric-powertrain";
    }
    if (unit === "safety_wiring") {
      return "electric-safety";
    }
    if (unit === "control_system") {
      return "electric-control";
    }
    return null;
  }

  if (dept === "meccanica") {
    if (unit === "vehicle_dynamics") {
      return "mech-vd";
    }
    if (unit === "mechanical_design") {
      return "mech-design";
    }
    if (unit === "aerodynamics") {
      return "mech-aero";
    }
    return null;
  }

  return null;
}

function toTeamMember(raw: DecapMemberRaw, index: number): TeamMember | null {
  const department = mapDepartmentFromDecap(raw);
  const name = (raw.name || "").trim();
  const role = (raw.role || "").trim();
  if (!department || !name) {
    return null;
  }

  const safeUnit = (raw.unit || "member").replace(/[^a-z0-9_-]+/gi, "-");
  return {
    id: `${department}-${safeUnit}-${index}`,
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

  const payload = (await response.json()) as { members?: DecapMemberRaw[] };
  return (payload.members ?? [])
    .filter((member) => member.visible !== false)
    .map((member, index) => toTeamMember(member, index))
    .filter((member): member is TeamMember => Boolean(member));
}
