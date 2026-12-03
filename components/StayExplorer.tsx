"use client";

import { useMemo, useState } from "react";
import { bookingUrl, rooms, type Room } from "@/lib/data";
import { Arrow } from "./Arrow";
import { ResponsiveImage } from "./ResponsiveImage";

export function StayExplorer() {
  const [kind, setKind] = useState<Room["kind"]>("Bungalow");
  const [selectedName, setSelectedName] = useState("Melati");
  const filtered = useMemo(() => rooms.filter((room) => room.kind === kind), [kind]);
  const selected = filtered.find((room) => room.name === selectedName) ?? filtered[0];

  const changeKind = (next: Room["kind"]) => {
    setKind(next);
    setSelectedName(rooms.find((room) => room.kind === next)?.name ?? "");
  };

  return (
    <section id="stay" className="stay frame" data-reveal>
      <div className="stay-heading" data-reveal-item>
        <h2>Made for slow days</h2>
        <div className="stay-switch" aria-label="Accommodation type">
          {(["Bungalow", "Villa"] as const).map((type) => (
            <button
              key={type}
              type="button"
              className={kind === type ? "is-active" : ""}
              aria-pressed={kind === type}
              onClick={() => changeKind(type)}
            >
              {type === "Bungalow" ? "Bungalows" : "Villas"}
            </button>
          ))}
        </div>
      </div>
      <div className="stay-stage">
        <div className="stay-photo" data-reveal-item>
          <ResponsiveImage
            key={selected.image}
            name={selected.image}
            alt={`${selected.name} ${selected.kind.toLowerCase()} at MU Bali`}
            sizes="(max-width: 800px) 100vw, 62vw"
            width={1000}
            height={750}
          />
        </div>
        <div className="stay-details" data-reveal-item>
          <div>
            <h3>{selected.name}</h3>
            <p className="stay-kind">{selected.kind}</p>
          </div>
          <ul className="stay-facts" aria-label="Room facts">
            <li>Sleeps {selected.sleeps}</li>
            <li>{selected.bedrooms} {selected.bedrooms === 1 ? "bedroom" : "bedrooms"}</li>
          </ul>
          <p>{selected.description}</p>
          <a className="button button-light" href={bookingUrl} target="_blank" rel="noreferrer">
            Check availability <Arrow />
          </a>
        </div>
      </div>
      <div className="room-rail" aria-label={`Choose a ${kind.toLowerCase()}`} data-reveal-item>
        {filtered.map((room) => (
          <button
            key={room.name}
            type="button"
            className={selected.name === room.name ? "is-active" : ""}
            aria-pressed={selected.name === room.name}
            onClick={() => setSelectedName(room.name)}
          >
            {room.name}
          </button>
        ))}
      </div>
    </section>
  );
}
