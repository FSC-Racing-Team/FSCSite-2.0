import { useEffect, useState } from "react";
import "./PartnersPage.css";
import PageDrawerMenu from "./PageDrawerMenu";

interface PartnersPageProps {
  onNavigate: (page: string) => void;
}

const levels = ["gold", "silver", "bronze"] as const;

type Sponsor = { name: string; logo: string; url?: string; visible?: boolean };
type Sponsors = Partial<Record<(typeof levels)[number], Sponsor[]>>;

export default function PartnersPage({ onNavigate }: PartnersPageProps) {
  const [sponsors, setSponsors] = useState<Sponsors>({});
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`${import.meta.env.BASE_URL}dev/data/sponsors.json?t=${Date.now()}`, { cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json() as Promise<Sponsors>;
      })
      .then((data) => { if (active) setSponsors(data); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, []);

  return (
    <main className="partnersPage">
      <PageDrawerMenu onNavigate={onNavigate} currentSection="sponsor" />

      <div className="partnersContainer">
        <header className="partnersHeader">
          <h1>I NOSTRI PARTNERS</h1>
        </header>

        <div className="partnerLevels">
          {failed ? <p>Impossibile caricare gli sponsor.</p> : null}
          {levels.map((level) => {
            const visible = (sponsors[level] ?? []).filter((sponsor) => sponsor.visible !== false && sponsor.logo);
            if (visible.length === 0) return null;
            const title = level.toUpperCase();
            return (
              <section className="partnerLevel" key={level}>
                <h2>{title}</h2>
                <div className="partnerLogos" aria-label={`Partner ${title}`}>
                  {visible.map(({ name, logo, url }) => (
                    <div className="partnerLogoSlot" key={`${name}-${logo}`}>
                      {url ? (
                        <a href={url} target="_blank" rel="noopener noreferrer">
                          <img src={logo} alt={name} />
                        </a>
                      ) : (
                        <img src={logo} alt={name} />
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}