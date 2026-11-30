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
  const isAbout = path === "/about";
  const isStudio = path === "/studio";

  return (
    <div className="min-h-screen bg-cream">
      <Nav />
      {isAbout ? <AboutPage /> : isStudio ? <StudioPage /> : <HomePage />}
      <Contact />
    </div>
  );
}
