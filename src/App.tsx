import Nav from "./components/Nav";
import Hero from "./components/Hero";
import {
  About,
  Approach,
  Campaign,
  Contact,
  Creators,
  FAQ,
  GlobalReach,
  Marquee,
  Services,
  Showcase,
} from "./components/Sections";

export default function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Approach />
      <Showcase />
      <Services />
      <Creators />
      <Campaign />
      <GlobalReach />
      <FAQ />
      <Contact />
    </div>
  );
}
