import type { FC } from "react";
import { PageLoader } from "./components/PageLoader";
import { GlobeLayer } from "./components/globe/GlobeLayer";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { Recognition } from "./components/Recognition";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

const App: FC = () => (
  <>
    <PageLoader />
    <GlobeLayer />
    <div id="site-content" className="relative z-10 w-full">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Experience />
      <Recognition />
      <Contact />
      <Footer />
    </div>
  </>
);

export default App;
