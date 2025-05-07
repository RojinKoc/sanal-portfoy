import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Hakkimda from "./pages/Hakkimda";
import Egitim from "./pages/Egitim";
import Projeler from "./pages/Projeler";
import Yetenekler from "./pages/Yetenekler";
import Iletisim from "./pages/Iletisim";
import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hakkimda" element={<Hakkimda />} />
          <Route path="/egitim" element={<Egitim />} />
          <Route path="/projeler" element={<Projeler />} />
          <Route path="/yetenekler" element={<Yetenekler />} />
          <Route path="/iletisim" element={<Iletisim />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
