import "./PartnersPage.css";
import PageDrawerMenu from "./PageDrawerMenu";

interface PartnersPageProps {
  onNavigate: (page: string) => void;
}

const partnerLevels = ["GOLD"];

type PartnerLogo = {
  src: string;
  alt: string;
  href?: string;
};

const partnerLogosByLevel: Record<string, PartnerLogo[]> = {
  GOLD: [
    { src: "/images/ONI WELDING.png", alt: "ONI Welding" },
    { src: "/images/PALMERI.png", alt: "Palmeri" },
    { src: "/images/SIEMENS.png", alt: "Siemens" },
    {
      src: "/images/vi-grade_red (2).png",
      alt: "VI-grade",
      href: "https://www.vi-grade.com/",
    },
  ],
};

export default function PartnersPage({ onNavigate }: PartnersPageProps) {
  return (
    <main className="partnersPage">
      <PageDrawerMenu onNavigate={onNavigate} currentSection="sponsor" />

      <div className="partnersContainer">
        <header className="partnersHeader">
          <h1>I NOSTRI PARTNERS</h1>
        </header>

        <div className="partnerLevels">
          {partnerLevels.map((level) => (
            <section className="partnerLevel" key={level}>
              <h2>{level}</h2>
              <div className="partnerLogos" aria-label={`Partner ${level}`}>
                {partnerLogosByLevel[level].map(({ src, alt, href }) => (
                  <div className="partnerLogoSlot" key={src}>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer">
                        <img src={src} alt={alt} />
                      </a>
                    ) : (
                      <img src={src} alt={alt} />
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}