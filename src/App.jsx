import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import DILabsPage from "./pages/DILabsPage";
import GenesisConceptsPage from "./pages/GenesisConceptsPage";
import StartupsPage from "./pages/StartupsPage";
import VFundPage from "./pages/VFundPage";
import BlogsPage from "./pages/BlogsPage";
import ContactPage from "./pages/ContactPage";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/di-labs" element={<DILabsPage />} />
          <Route path="/genesis-concepts" element={<GenesisConceptsPage />} />
          <Route path="/startups" element={<StartupsPage />} />
          <Route path="/vfund" element={<VFundPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;