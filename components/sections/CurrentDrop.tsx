import CTA from "../CTA";
import { getCollection } from "@/data/collections";
import { altFor } from "@/data/images";

// 04 / CURRENT DROP — the featured collection (Editions: art in LED slim frames),
// as one slim row: the words and two frames. Hovering a frame lights it up.
const lit = (src: string) => src.replace(/(\.\w+)$/, "-lit$1");

// The "-lit" photo is the same frame with room around it for the glow.
// These are the pixel sizes of both, so the two line up exactly.
const FRAMES = [
  { src: "/objects/pomegranate-study.webp", w: 812, h: 1146, litW: 1072, litH: 1400 },
  { src: "/objects/smoke-and-feathers.webp", w: 918, h: 1104, litW: 1196, litH: 1382 },
];

export default function CurrentDrop() {
  const c = getCollection("editions");
  if (!c) return null;

  return (
    <section className="drop drop--slim" id="current-drop" aria-label={c.name}>
      <div className="drop__slim">
        <div className="drop__text">
          <span className="drop__index">04 / {c.name}</span>
          <h2 className="drop__title">{c.title}</h2>
          <p className="drop__intro">{c.intro[0]}</p>
          <div className="drop__cta">
            <CTA href={`/collections/${c.slug}`} variant="link">EXPLORE LIT FRAMES</CTA>
          </div>
        </div>
        {FRAMES.map((f, i) => (
          <figure key={f.src} className="drop__panel drop__lit">
            <div className="drop__frame" style={{ aspectRatio: `${f.w} / ${f.h}` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.src} alt={altFor(f.src, `${c.name} detail`)} loading="lazy" decoding="async" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="drop__litimg"
                src={lit(f.src)}
                alt=""
                aria-hidden
                loading="lazy"
                decoding="async"
                style={{
                  width: `${(f.litW / f.w) * 100}%`,
                  height: `${(f.litH / f.h) * 100}%`,
                  left: `${((f.w - f.litW) / 2 / f.w) * 100}%`,
                  top: `${((f.h - f.litH) / 2 / f.h) * 100}%`,
                }}
              />
            </div>
            {i === 0 && <span className="drop__hint" aria-hidden>HOVER TO LIGHT ↯</span>}
          </figure>
        ))}
      </div>
    </section>
  );
}
