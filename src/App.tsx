import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { AnimationProvider } from "./contexts/AnimationContext";
import "./styles/globals.css";

import Header from "./components/HeaderFooter/Header/Header";
import Home from "./pages/Home";
import UX from "../app/UX/page";
import Accessibility from "../app/Accessibility/page";
import Branding from "../app/Branding/page";
import Art from "../app/Art/page";
// import Gallery from "./components/Gallery/Gallery"; // ← COMMENTED OUT
import Footer from "./components/HeaderFooter/Footer/Footer";
import WideColorfulScrollbar from "./components/HeaderFooter/WideColorfulScrollbar/WideColorfulScrollbar";
import AnimationToggle from "./components/AnimationToggle/AnimationToggle";

const AppContent = () => {
  return (
    <div className="app">
      <Header />
      <div className="main">
        <div className="content-container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/UX" element={<UX />} />
            <Route path="/Accessibility" element={<Accessibility />} />
            <Route path="/Branding" element={<Branding />} />
            <Route path="/Art" element={<Art />} />
          </Routes>
        </div>
      </div>

      {/* {selectedItem && (
        <Gallery item={selectedItem} onClose={() => setSelectedItem(null)} />
      )} */}

      <AnimationToggle />
      <Footer />
    </div>
  );
};

const App = () => {
  return (
    <AnimationProvider>
      <Router>
        <WideColorfulScrollbar />
        <AppContent />
      </Router>
    </AnimationProvider>
  );
};

export default App;
