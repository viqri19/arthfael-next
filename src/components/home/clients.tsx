import type { Row } from "@/lib/types";

export function Clients({ clients }: { clients: Row[] }) {
  const names = clients.length ? clients.map((c) => c.name) : ["Arthfael Creative Media"];
  const track = [...names, ...names];
  return (
    <div className="sponsor" aria-label="Klien dan mitra">
      <div className="track" id="clientTrack">
        {track.map((n, i) => (
          <span key={i}>{n}</span>
        ))}
      </div>
    </div>
  );
}
