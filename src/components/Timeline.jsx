import { useEffect, useRef, useState } from "react";
import { hero, links, projects as allProjects } from "../content";
import { getMedia } from "../lib/media";
import useReducedMotion from "../lib/useReducedMotion";
import Todo from "./Todo";
import { screens } from "./screens";

const projects = allProjects.filter((project) => project.onTimeline !== false);
const CLIP = 8; // seconds each project plays
const LAUNCH = 1.2; // clips open on a logo; this is just past it
const REVEAL = 6; // the drawn screens finish animating here, then hold
const FINISHED = 7.2; // every clip has reached its last screen by here
const TOTAL = CLIP * projects.length;

export default function Timeline({ onOpenProject }) {
  const reduced = useReducedMotion();
  const section = useRef(null);
  const [time, setTime] = useState(reduced ? LAUNCH : 0);
  const [playing, setPlaying] = useState(!reduced);
  const [take, setTake] = useState(0); // goes up on each click, so a clip replays from the top
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reduced) setPlaying(false);
  }, [reduced]);

  // Don't animate while the timeline is scrolled out of view.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  const running = playing && visible;
  useEffect(() => {
    if (!running) return;
    let frame;
    let last = performance.now();
    const tick = (now) => {
      const elapsed = Math.max(0, Math.min(now - last, 100)) / 1000;
      last = now;
      setTime((t) => (t + elapsed) % TOTAL);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running]);

  const index = Math.min(projects.length - 1, Math.floor(time / CLIP));
  const project = projects[index];
  const progress = Math.min(1, (time - index * CLIP) / REVEAL);

  // Jump to the start of a clip, or to its finished frame when paused.
  const goTo = (i) => {
    setTime(i * CLIP + (playing ? 0 : FINISHED));
    setTake((n) => n + 1);
  };

  return (
    <section
      id="top"
      className="timeline"
      ref={section}
      style={{ "--glow": project.color }}
      aria-label="Project timeline"
    >
      <div className="wrap hero">
        <div className="hero-copy">
          <h1>{hero.title}</h1>
          <p className="hero-intro">{hero.intro}</p>
          <div className="buttons">
            {links.resume ? (
              <a className="outline button" href={links.resume}>
                Read my resume
              </a>
            ) : (
              <Todo>Resume button: add your PDF</Todo>
            )}
          </div>
          <div className="now-playing">
            <h2 style={{ color: project.color }}>{project.name}</h2>
            <p>{project.line}</p>
            <p className="now-stack">{project.stack}</p>
            <div className="now-actions">
              {project.appStore && (
                <a className="button" href={project.appStore}>
                  Get {project.name} on the App Store
                </a>
              )}
              {project.appStore === null && (
                <span className="coming-soon">Coming soon to the App Store</span>
              )}
              <a
                className="see-below"
                href={`#${project.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  onOpenProject(project.id);
                }}
              >
                See {project.name} below
              </a>
            </div>
          </div>
        </div>
        <Stage
          project={project}
          progress={progress}
          running={running}
          at={running ? null : time - index * CLIP}
          take={take}
        />
      </div>

      <div className="track">
        <div className="wrap track-row">
          <button
            className="play"
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause" : "Play"}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d={playing ? "M5 3h5v18H5zM14 3h5v18h-5z" : "M5 2l16 10L5 22z"}
                fill="currentColor"
              />
            </svg>
          </button>
          <div className="track-body">
            <input
              className="scrub"
              type="range"
              min="0"
              max={TOTAL - 0.05}
              step="0.05"
              value={time}
              aria-label="Scrub through my projects"
              aria-valuetext={project.name}
              onChange={(event) => {
                setPlaying(false);
                setTime(Number(event.target.value));
              }}
            />
            <div
              className="playhead"
              style={{ left: `${(time / TOTAL) * 100}%` }}
              aria-hidden="true"
            />
            <div className="clips">
              {projects.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  className="clip"
                  style={{ background: p.color }}
                  aria-label={`Play ${p.name}`}
                  aria-pressed={i === index}
                  onClick={() => goTo(i)}
                >
                  <strong>{p.short}</strong>
                  <span>{p.kind}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// A real recording from src/media wins. Until there is one, the drawn screen plays.
function Stage({ project, progress, running, at, take }) {
  const file = getMedia(project.media);
  const Screen = screens[project.id];
  const content = file ? (
    <Recording
      key={`${project.id}-${take}`}
      file={file}
      label={`${project.name} in use`}
      running={running}
      at={at}
    />
  ) : (
    <Screen p={progress} />
  );

  return (
    <div className="stage">
      {project.id === "scenerio" ? (
        <div className="window">{content}</div>
      ) : (
        <div className="phone">
          <div className="phone-screen">
            {content}
            {!file && <div className="island" />}
          </div>
        </div>
      )}
    </div>
  );
}

function Recording({ file, label, running, at }) {
  const video = useRef(null);
  useEffect(() => {
    if (!video.current) return;
    // Clips don't loop: a finished one holds its last frame until the next project.
    if (running && !video.current.ended) video.current.play().catch(() => {});
    if (!running) video.current.pause();
  }, [running]);

  // While paused, show the frame under the playhead.
  useEffect(() => {
    if (at !== null && video.current) video.current.currentTime = at;
  }, [at]);

  if (!file.isVideo)
    return <img className="recording" src={file.url} alt={label} />;
  return (
    <video
      ref={video}
      className="recording"
      src={file.url}
      aria-label={label}
      muted
      playsInline
      preload="auto"
    />
  );
}
