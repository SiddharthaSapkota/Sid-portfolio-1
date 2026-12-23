import { useState } from "react";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import About from "./pages/About";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Footer from "./components/Footer";
import Technologies from "./pages/Technologies";
import Achievements from "./pages/Achievements";
import Education from "./pages/Education";
import PrivacySettings from "./components/PrivacySettings";

function App() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100">
      <Navbar />

      <main>
        <Home />
        <About />
        <Experience />
        <Technologies />
        <Projects />
        <Achievements />
        <Education />
      </main>

      <Footer
        onPrivacySettings={() => setPrivacyOpen(true)}
      />

      <PrivacySettings
        open={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />
    </div>
  );
}

export default App;