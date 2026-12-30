import { useEffect, useState } from "react";
import Header from "./components/Header";
import Timeline from "./components/Timeline";
import About from "./components/About";
import Work from "./components/Work";
import Stack from "./components/Stack";
import Contact from "./components/Contact";

export default function App() {
  const [target, setTarget] = useState(
    () => window.location.hash.slice(1) || null,
  );
  useEffect(() => {
    if (!target) return;
    document.getElementById(target)?.scrollIntoView();
    setTarget(null);
  }, [target]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Timeline onOpenProject={setTarget} />
        <About />
        <Work />
        <Stack />
      </main>
      <Contact />
    </>
  );
}
