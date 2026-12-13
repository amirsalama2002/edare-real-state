import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ScrollToTop from "./components/ScrollToTop";
import ScrollToTopButton from "./components/ScrollToTopButton";

const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const Contact = lazy(() => import("./pages/Contact"));
const AjmanProperties = lazy(() => import("./components/AjmanProperties"));
const HeritageAjmanProperties = lazy(() => import("./components/HeritageAjmanProperties"));
const GlobalDiscoverSection = lazy(() => import("./components/GlobalDiscoverSection"));
const OurCommunities = lazy(() => import("./components/OurCommunities"));

function App() {
  return (
    <>
      <Preloader duration={1700} />
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <main id="main-content">
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/properties/ajman" element={<AjmanProperties />} />
              <Route path="/about-edara" element={<About />} />
              <Route path="/services-edara" element={<Services />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/discover-Luxury-edara" element={<HeritageAjmanProperties />} />
              <Route path="/discover-Global-edara" element={<GlobalDiscoverSection />} />
              <Route path="/communities" element={<OurCommunities />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </main>
        <ScrollToTopButton />
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;