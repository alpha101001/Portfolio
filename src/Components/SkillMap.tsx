"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { type Place, rowMiddles } from "@/Utils/SkillMap";
import { ArrowRight } from "./UI/Primitives";

export interface MapGroup {
  title: string;
  skills: { name: string; image?: StaticImageData; places: string[] }[];
}

interface SkillMapProps {
  groups: MapGroup[];
  places: Place[];
}

interface Choice {
  side: "skill" | "place";
  id: string;
}

// In rem. Rows have fixed heights, so the lines need no measuring and are in the HTML.
const CAPTION_HEIGHT = 2.75;
const ROW_HEIGHT = 2.75;

const list = new Intl.ListFormat("en-GB");

const SkillMap = ({ groups, places }: SkillMapProps) => {
  const [picked, setPicked] = useState<Choice>({ side: "skill", id: groups[0].skills[0].name });
  // A mouse can look without picking.
  const [hovered, setHovered] = useState<Choice | null>(null);
  const shown = hovered ?? picked;

  const skills = groups.flatMap((group) => group.skills);
  const { middles, height } = rowMiddles(
    groups.map((group) => group.skills.length),
    CAPTION_HEIGHT,
    ROW_HEIGHT,
  );
  const placeHeight = height / places.length;

  const isLit = ({ side, id }: Choice) => {
    if (side === shown.side) return id === shown.id;
    const [skill, place] = side === "skill" ? [id, shown.id] : [shown.id, id];
    return skills.some(({ name, places: used }) => name === skill && used.includes(place));
  };

  const describe = ({ side, id }: Choice) => {
    if (side === "place") {
      const used = skills.filter((skill) => skill.places.includes(id)).map(({ name }) => name);
      return { name: places.find((place) => place.id === id)?.name, related: list.format(used) };
    }
    const used = skills.find(({ name }) => name === id)?.places ?? [];
    const names = places.filter((place) => used.includes(place.id)).map(({ name }) => name);
    return { name: id, related: list.format(names) };
  };

  const buttonProps = (choice: Choice) => ({
    type: "button" as const,
    "aria-pressed": picked.side === choice.side && picked.id === choice.id,
    onClick: () => setPicked(choice),
    onPointerEnter: (event: { pointerType: string }) => {
      if (event.pointerType === "mouse") setHovered(choice);
    },
    onPointerLeave: () => setHovered(null),
  });

  const sentence = describe(shown);
  const announced = describe(picked);
  const shownPlace = shown.side === "place" && places.find(({ id }) => id === shown.id);

  return (
    <div>
      <div className="flex min-h-24 flex-wrap content-start items-baseline gap-x-6 gap-y-1 text-soft sm:min-h-16 md:text-lg">
        <p>
          <span className="font-bold text-primary">{sentence.name}:</span> {sentence.related}
        </p>
        {shownPlace && shownPlace.href && (
          <a
            href={shownPlace.href}
            className="inline-flex min-h-11 items-center gap-2 font-bold text-primary underline-offset-4 hover:underline"
          >
            Open {shownPlace.name} <ArrowRight />
          </a>
        )}
        <p role="status" className="sr-only">
          {announced.name}: {announced.related}
        </p>
      </div>

      <div className="skill-map" style={{ height: `${height}rem` }}>
        <div>
          {groups.map((group) => (
            <div key={group.title}>
              <h3
                className="flex items-center text-sm text-subtle"
                style={{ height: `${CAPTION_HEIGHT}rem` }}
              >
                {group.title}
              </h3>
              <ul>
                {group.skills.map(({ name, image }) => {
                  const lit = isLit({ side: "skill", id: name });
                  return (
                    <li key={name} style={{ height: `${ROW_HEIGHT}rem` }}>
                      <button
                        {...buttonProps({ side: "skill", id: name })}
                        className={`flex size-full items-center gap-2 rounded-control text-left font-semibold sm:gap-3 transition-colors hover:text-primary ${
                          lit ? "text-text" : "text-muted"
                        }`}
                      >
                        <span className="flex size-6 shrink-0 items-center justify-center max-sm:hidden">
                          {image && <Image src={image} alt="" width={20} height={20} className="size-5 object-contain" />}
                        </span>
                        <span className="flex-1">{name}</span>
                        <span aria-hidden="true" className={`light transition-all ${lit ? "" : "light-off"}`} />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <svg viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" fill="none" aria-hidden="true">
          {skills.flatMap((skill, row) =>
            skill.places.map((id) => {
              const from = middles[row];
              const to = (places.findIndex((place) => place.id === id) + 0.5) * placeHeight;
              const isOn = shown.id === (shown.side === "skill" ? skill.name : id);
              return (
                <path
                  key={`${skill.name}-${id}`}
                  d={`M0 ${from}C55 ${from} 45 ${to.toFixed(2)} 100 ${to.toFixed(2)}`}
                  className={isOn ? "is-on" : undefined}
                  vectorEffect="non-scaling-stroke"
                />
              );
            }),
          )}
        </svg>

        <ul aria-label="Where I used them" className="grid auto-rows-fr">
          {places.map(({ id, name, note }) => {
            const lit = isLit({ side: "place", id });
            return (
              <li key={id}>
                <button
                  {...buttonProps({ side: "place", id })}
                  className={`flex size-full items-center gap-2 rounded-control text-left leading-tight sm:gap-3 transition-colors hover:text-primary ${
                    lit ? "text-text" : "text-subtle"
                  }`}
                >
                  <span aria-hidden="true" className={`light transition-all ${lit ? "" : "light-off"}`} />
                  <span className="flex flex-wrap items-baseline gap-x-3">
                    <span className="font-semibold">{name}</span>{" "}
                    <span className="text-sm text-subtle max-sm:sr-only">{note}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default SkillMap;
