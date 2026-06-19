import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import EducationHighlight from "./components/EducationHighlight";
import Stats from "./components/Stats";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Volunteer from "./components/Volunteer";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <EducationHighlight />
      <Stats />
      <Projects />
      <Achievements />
      <Volunteer />
      <Contact />
      <Footer />
    </>
  );
}

export default App;