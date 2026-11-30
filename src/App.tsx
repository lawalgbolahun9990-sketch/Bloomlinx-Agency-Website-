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

export default function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Nav />
      <Hero />
      <About />
      <Approach />
      <Showcase />
      <Services />
      <Creators />

      <GlobalReach />
      <FAQ />
      <Contact />
    </div>
  );
}
