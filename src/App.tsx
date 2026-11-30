import type { ComponentType } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import {
  About,
  Approach,
  Contact,
  Creators,
  FAQ,
  GlobalReach,
  Services,
  Showcase,
} from "./components/Sections";
import AboutPage from "./pages/AboutPage";
import StudioPage from "./pages/StudioPage";
import ServicesPage from "./pages/ServicesPage";
import HowWeWorkPage from "./pages/HowWeWorkPage";
import CreatorsPage from "./pages/CreatorsPage";

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Approach />
      <Showcase />
      <Services />
      <Creators />
      <GlobalReach />
      <FAQ />
    </>
  );
}

export default function App() {
  const path = window.location.pathname.replace(/\\/+$/, "") || "/";
  const pages: Record<string, ComponentType> = {
    "/about": AboutPage,
    "/studio": StudioPage,
    "/services": ServicesPage,
    "/how-we-work": HowWeWorkPage,
    "/creators": CreatorsPage,
  };
  const Page = pages[path];

  return (
    <div className="min-h-screen bg-cream">
      <Nav />
      {Page ? <Page /> : <HomePage />}
      <Contact />
    </div>
  );
}
