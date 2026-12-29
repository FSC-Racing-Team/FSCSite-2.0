import "./ElectricPage.css";
import ContactGate from "./Contacts";
import FscFooter from "./FscFooter";
import PageDrawerMenu from "./PageDrawerMenu";
import DepartmentMembers from "./DepartmentMembers";
import BackgroundFX from "./BackgroundFX";
import useLowPerformanceMode from "../hooks/useLowPerformanceMode";

type ElectricDivision = "electric-powertrain" | "electric-safety" | "electric-control";

interface ElectricDivisionPageProps {
  onNavigate: (page: string) => void;
  division: ElectricDivision;
}

const titles: Record<ElectricDivision, string> = {
  "electric-powertrain": "POWERTRAIN",
  "electric-safety": "SAFETY AND WIRING",
  "electric-control": "CONTROL SYSTEM"
};

export default function ElectricDivisionPage({ onNavigate, division }: ElectricDivisionPageProps) {
  const isLowPerformance = useLowPerformanceMode();
  const title = titles[division];

  return (
    <>
      <BackgroundFX lite={isLowPerformance} />

      <div className="mech-page electric-page">
        <PageDrawerMenu onNavigate={onNavigate} currentSection={division} />

        <section className="mech-section-wrapper electric-division-wrapper">
          <div className="mech-section-container electric-section">
            <h2 className="teamV3Title deptSectionTitle">{title}</h2>

            <DepartmentMembers title={`Team ${title}`} department={division} />
          </div>
        </section>

        <ContactGate />
        <FscFooter />
      </div>
    </>
  );
}
