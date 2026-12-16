// Chooses which page to show: "/" is the main page, "/architecture" is the Architecture page
// The main page: curtain loader, navbar, phone menu, and every section
import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import me from "./assets/me.jpg";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Menu from "./components/Menu";
import BackToTop from "./components/BackToTop";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Architecture from "./pages/Architecture";

// every section on the page, top to bottom
const sectionIds = [
  "home",
  "about",
  "skills",
  "experience",
  "projects",
  "contact",
];

// the main page (this used to be App)
function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [open, setOpen] = useState(false); // the curtain is opening
  const [heroReady, setHeroReady] = useState(false); // the hero animation can start
  const [loading, setLoading] = useState(true); // the loader is still on the page
  const [active, setActive] = useState("home"); // which link is orange

  // open the curtain after at least 1.6s, once the hero photo is ready, and never later than 2.5s
  useEffect(() => {
    const start = Date.now();
    let opened = false;
    let timer: number | undefined;

    const openNow = () => {
      if (opened) return;
      opened = true;
      setOpen(true);
    };

    const finish = () => {
      const wait = Math.max(0, 1600 - (Date.now() - start));
      timer = window.setTimeout(openNow, wait);
    };

    const img = new Image();
    img.onload = finish;
    img.onerror = finish;
    img.src = me;

    const max = window.setTimeout(openNow, 2500);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(max);
    };
  }, []);

  // when the curtain opens: start the hero animation, then remove the loader
  useEffect(() => {
    if (!open) return;
    const t1 = window.setTimeout(() => setHeroReady(true), 350);
    const t2 = window.setTimeout(() => setLoading(false), 1000);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [open]);

  // no scrolling while the loader is showing
  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
  }, [loading]);

  // find the section you are in, so the right link turns orange
  // (Skills and Experience count as part of About, since they have no link of their own)
  useEffect(() => {
    const update = () => {
      const mark = window.scrollY + window.innerHeight * 0.35;
      let current = "home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= mark) {
          current = id;
        }
      }
      if (current === "skills" || current === "experience") current = "about";
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="relative bg-page">
      <Navbar active={active} onMenu={() => setMenuOpen(true)} />
      <Menu
        open={menuOpen}
        active={active}
        onClose={() => setMenuOpen(false)}
      />
      <Hero ready={heroReady} />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <BackToTop />

      {loading && <Loader open={open} />}
    </div>
  );
}

// when you open a new page, start at the top (but let #links like #about still work)
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/architecture" element={<Architecture />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
}
