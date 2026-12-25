"use client";

import { useState } from "react";
import DemoFrame, { type DemoProps } from "./DemoFrame";

const songs = [
  { slug: "rain-on-tin", title: "Rain on Tin", artist: "The Umbrella Club", length: "3:12" },
  { slug: "night-bus-home", title: "Night Bus Home", artist: "Last Stop Choir", length: "4:05" },
  { slug: "rooftop-cricket", title: "Rooftop Cricket", artist: "Six and Out", length: "2:48" },
  { slug: "tea-at-six", title: "Tea at Six", artist: "The Paper Kettles", length: "3:31" },
];

// The home page and an about page, as on many sites before each song has a page.
const FIRST_PAGES = 2;

const SongPages = ({ startOpen }: DemoProps) => {
  const [made, setMade] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);

  const song = songs.find(({ slug }) => slug === selected);
  const total = FIRST_PAGES + made.length;
  const hasAll = made.length === songs.length;

  const open = (slug: string) => {
    setSelected(slug);
    setMade((current) => (current.includes(slug) ? current : [...current, slug]));
  };

  const toggleAll = () => {
    setMade(hasAll ? [] : songs.map(({ slug }) => slug));
    setSelected(hasAll ? null : (selected ?? songs[0].slug));
  };

  return (
    <DemoFrame
      title="Try it: give a song its own page"
      startOpen={startOpen}
      action={
        <button
          type="button"
          onClick={toggleAll}
          className="min-h-11 rounded-control font-bold text-primary underline-offset-4 hover:underline"
        >
          {hasAll ? "Start over" : "Make all pages"}
        </button>
      }
      message={`${total} pages search engines can find`}
    >
      <div className="grid gap-5 @lg:grid-cols-[1.1fr_1fr]">
        <ul className="grid content-start gap-2">
          {songs.map(({ slug, title, artist }) => {
            const isMade = made.includes(slug);
            return (
              <li key={slug}>
                <button
                  type="button"
                  aria-pressed={slug === selected}
                  onClick={() => open(slug)}
                  className="flex min-h-15 w-full items-center gap-3.5 rounded-control border border-line bg-background/40 px-4 py-2 text-left transition-colors hover:border-line-strong aria-pressed:border-primary"
                >
                  <span aria-hidden="true" className={`light transition-all ${isMade ? "" : "light-off"}`} />
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="block text-base font-bold">{title}</span>{" "}
                    <span className="text-sm text-subtle">{artist}</span>
                  </span>{" "}
                  <span className="text-sm text-muted">{isMade ? "Show" : "Make page"}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex min-h-48 flex-col rounded-card bg-background/70 p-5">
          <p className="text-sm text-subtle">Search result</p>
          {song ? (
            <div key={song.slug} className="reveal mt-3">
              <p className="text-sm break-words text-muted">example.com/songs/{song.slug}</p>
              <p className="mt-1 text-lg leading-snug font-bold text-primary">
                {song.title} by {song.artist}
              </p>
              <p className="mt-2 leading-snug text-soft">
                Listen to {song.title} ({song.length}), with lyrics and more from {song.artist}.
              </p>
            </div>
          ) : (
            <p className="mt-3 leading-snug text-soft">
              No song has its own page yet, so searching for one finds nothing. Pick a song to make
              its page.
            </p>
          )}
          <p aria-hidden="true" className="mt-auto flex gap-2 pt-5 text-lg">
            {Array.from({ length: FIRST_PAGES + songs.length }, (_, i) => (
              <span key={i} className={`light transition-all duration-500 ${i < total ? "" : "light-off"}`} />
            ))}
          </p>
        </div>
      </div>
    </DemoFrame>
  );
};

export default SongPages;
