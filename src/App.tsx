import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { JsonLd } from "./components/JsonLd";

import Home from "./LandingPage/Home";
import Gallery from "./LandingPage/Gallery";
import ScrollToTop from "./LandingPage/ScrollToTop";

function App() {
  return (
    <BrowserRouter>
      <JsonLd />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
      </Routes>
      <Analytics />
    </BrowserRouter>
  );
}

export default App;
