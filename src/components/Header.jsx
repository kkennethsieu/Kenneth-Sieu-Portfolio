import { useEffect, useState } from "react";

// Sits flat at the top of the page, then pulls in to a floating glass bar on scroll.
export default function Header() {
  const [floating, setFloating] = useState(false);

  useEffect(() => {
    const update = () => setFloating(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={floating ? "site-header floating" : "site-header"}>
      <div className="bar">
        <a className="wordmark" href="#top">
          Kenneth Sieu
        </a>
        <nav aria-label="Main">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#stack">Stack</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
