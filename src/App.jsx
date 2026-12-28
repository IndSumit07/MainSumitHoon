import { useLayoutEffect } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import Home from "./pages/Home";
import { Routes, Route, useLocation } from "react-router-dom";
import Projects from "./components/Projects";
import Experiences from "./components/Experiences";
import GetInTouch from "./pages/GetInTouch";
import NotFound from "./pages/NotFound";
import Resume from "./pages/Resume";
import Certificates from "./components/Certificates";

const App = () => {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects full />} />
        <Route path="/experience" element={<Experiences full />} />
        <Route path="/certificates" element={<Certificates full />} />
        <Route path="/contact" element={<GetInTouch />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <SpeedInsights />
    </>
  );
};

export default App;
