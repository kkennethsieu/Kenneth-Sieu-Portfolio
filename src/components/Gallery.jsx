import { useEffect, useRef, useState } from "react";
import { captions } from "../content";
import { getMediaSet } from "../lib/media";
import useReducedMotion from "../lib/useReducedMotion";
import Media from "./Media";

// One file shows on its own. Two or more become a carousel you can swipe, click or arrow through.
// `loop` plays silent clips on repeat: true for every file, or a list of file names.
// Anything inside <Gallery> goes first, as a slide of its own, with `introCaption` under it.
export default function Gallery({
  name,
  label,
  className = "",
  loop = false,
  introCaption,
  children,
}) {
  const files = getMediaSet(name);
  const items = children
    ? [{ name: "intro", intro: children }, ...files]
    : files;
  const loops = (file) => loop === true || (loop && loop.includes(file));
  const reduced = useReducedMotion();
  const track = useRef(null);
  const [current, setCurrent] = useState(0);

  // Only the slide on screen plays.
  useEffect(() => {
    track.current?.querySelectorAll("li").forEach((slide, i) => {
      const video = slide.querySelector("video");
      if (!video) return;
      if (i !== current) video.pause();
      else if (video.loop && !reduced) {
        video.currentTime = 0;
        video.play().catch(() => {});
      }
    });
  }, [current, reduced]);

  if (items.length < 2) {
    if (children) return <div className="gallery">{children}</div>;
    return (
      <div className="gallery">
        <Media
          name={items[0]?.name ?? name}
          label={label}
          className={className}
          loop={loops(items[0]?.name ?? name)}
        />
      </div>
    );
  }

  const goTo = (i) => {
    const index = Math.max(0, Math.min(items.length - 1, i));
    track.current.scrollTo({
      left: index * track.current.clientWidth,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <div
      className="gallery"
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <ul
        className="slides"
        ref={track}
        tabIndex={0}
        aria-label={`${label}, ${items.length} slides`}
        onScroll={(event) =>
          setCurrent(
            Math.round(
              event.currentTarget.scrollLeft / event.currentTarget.clientWidth,
            ),
          )
        }
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
          if (!step) return;
          event.preventDefault();
          goTo(current + step);
        }}
      >
        {items.map((item, i) => (
          <li key={item.name} inert={i !== current}>
            {item.intro ?? (
              <Media
                name={item.name}
                label={
                  captions[item.name] ??
                  (i === 0 || children
                    ? label
                    : `${label}, ${i + 1} of ${items.length}`)
                }
                className={className}
                loop={loops(item.name)}
              />
            )}
          </li>
        ))}
      </ul>
      <div className="slide-bar">
        <p aria-live="polite">
          {items[current]?.intro
            ? introCaption
            : captions[items[current]?.name]}
        </p>
        <span>
          {current + 1} / {items.length}
        </span>
        <button
          type="button"
          onClick={() => goTo(current - 1)}
          aria-label="Previous slide"
          aria-disabled={current === 0}
        >
          <Arrow d="M15 5l-7 7 7 7" />
        </button>
        <button
          type="button"
          onClick={() => goTo(current + 1)}
          aria-label="Next slide"
          aria-disabled={current === items.length - 1}
        >
          <Arrow d="M9 5l7 7-7 7" />
        </button>
      </div>
    </div>
  );
}

function Arrow({ d }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}
