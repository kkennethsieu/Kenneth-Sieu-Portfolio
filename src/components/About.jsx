import { about, path } from "../content";
import Media from "./Media";
import Todo from "./Todo";

export default function About() {
  return (
    <section id="about" className="wrap section">
      <div className="about">
        <div>
          <h2 className="display">{about.title}</h2>
          {about.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <Media
          name="about-photo"
          label="Kenneth Sieu smiling outdoors"
          className="portrait"
        />
      </div>

      <h3 className="path-title">How I got here</h3>
      <ol className="path">
        {path.map((stop) => (
          <li key={stop.title}>
            <span
              className="dot"
              style={{ background: stop.color }}
              aria-hidden="true"
            />
            {stop.dates ? (
              <span className="dates">{stop.dates}</span>
            ) : (
              <Todo>Dates</Todo>
            )}
            <h4>{stop.title}</h4>
            <p>
              {stop.detail} {stop.lesson}
            </p>
            {stop.lesson === null && <Todo>What you learned</Todo>}
          </li>
        ))}
      </ol>
    </section>
  );
}
