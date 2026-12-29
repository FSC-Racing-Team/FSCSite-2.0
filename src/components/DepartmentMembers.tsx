import { useEffect, useState } from "react";
import { loadMembers, type TeamMember } from "../lib/teamMembers";
import type { TeamDepartment } from "../lib/teamMembers";

interface DepartmentMembersProps {
  title: string;
  department: TeamDepartment;
}

export default function DepartmentMembers({ title, department }: DepartmentMembersProps) {
  const [allMembers, setAllMembers] = useState<TeamMember[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    loadMembers()
      .then((loaded) => { if (active) setAllMembers(loaded); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, []);

  const members = (allMembers ?? [])
    .filter((member) => member.department === department)
    .sort((first, second) => {
      if (first.cardSize !== second.cardSize) {
        return first.cardSize === "lead" ? -1 : 1;
      }
      return (first.order ?? 0) - (second.order ?? 0) || first.name.localeCompare(second.name);
    });

  const leadMembers = members.filter((member) => member.cardSize === "lead");
  const regularMembers = members.filter((member) => member.cardSize !== "lead");

  const renderMemberCard = (member: TeamMember) => {
    const githubUrl = member.github ? `https://github.com/${member.github}` : "";
    const linkedinUrl = member.linkedinUrl?.trim() ?? "";
    const hasLinkedin = linkedinUrl.length > 0;

    const openLinkedin = () => {
      window.open(linkedinUrl, "_blank", "noopener,noreferrer");
    };

    const avatar = member.imageUrl ? (
      <img className="dept-member-avatar" src={member.imageUrl} alt={member.name} />
    ) : (
      <div className="dept-member-avatar dept-member-avatar--placeholder" />
    );

    return (
      <article
        key={member.id}
        className={`dept-member-card dept-member-card--${member.cardSize}${hasLinkedin ? " dept-member-card--clickable" : ""}`}
        tabIndex={hasLinkedin ? 0 : undefined}
        role={hasLinkedin ? "link" : undefined}
        onClick={hasLinkedin ? openLinkedin : undefined}
        onKeyDown={hasLinkedin ? (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openLinkedin();
          }
        } : undefined}
      >
        <div className="dept-member-avatar-wrap">
          {avatar}
        </div>

        <div className="dept-member-content">
          <div className="dept-member-name">{member.name}</div>
          {member.role ? <div className="dept-member-role">{member.role}</div> : null}

          {githubUrl ? (
            <div className="dept-member-links">
              <a href={githubUrl} target="_blank" rel="noreferrer noopener">GitHub</a>
            </div>
          ) : null}
        </div>
      </article>
    );
  };

  return (
    <section className="dept-members" aria-label={`${title} team members`}>
      <h3 className="dept-members-title">{title}</h3>
      {members.length === 0 ? (
        <p className="dept-members-empty">
          {failed ? "Impossibile caricare i membri." : allMembers ? "Nessun membro configurato per questa area." : "Caricamento…"}
        </p>
      ) : (
        <div className={`dept-members-layout${leadMembers.length === 0 ? " dept-members-layout--no-leads" : ""}`}>
          {leadMembers.length > 0 ? (
            <div className="dept-members-leads">
              {leadMembers.map(renderMemberCard)}
            </div>
          ) : null}

          <div className="dept-members-regular">
            {regularMembers.map(renderMemberCard)}
          </div>
        </div>
      )}
    </section>
  );
}
