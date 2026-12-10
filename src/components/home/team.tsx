import { SubTitle } from "../site/shared";
import { renderAccent } from "@/lib/format";
import { initials } from "@/lib/icons";
import type { Row } from "@/lib/types";

export function Team({ settings, team }: { settings: Record<string, string>; team: Row[] }) {
  return (
    <section className="section team" id="tim">
      <div className="container">
        <div className="team__head">
          <SubTitle>{settings.home_team_eyebrow || "Tim Kami"}</SubTitle>
          <h2 className="title-anim fade-top">{renderAccent(settings.home_team_title || "Orang-orang di Balik Karya")}</h2>
        </div>
        <div className="team__grid" id="teamGrid">
          {team.map((m) => (
            <article className="member fade-top" key={m.id}>
              <div className="photo">
                {m.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={m.photo} alt={m.name} loading="lazy" />
                ) : (
                  <span className="init">{initials(m.name)}</span>
                )}
              </div>
              <div className="body">
                <div className="name">{m.name}</div>
                <div className="role">{m.role || ""}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
