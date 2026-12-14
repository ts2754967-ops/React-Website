import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import "./styles/sass/main.scss";
import { library } from "@fortawesome/fontawesome-svg-core";
import { faPhone, faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ContactForm from './components/ContactForm';
import BenefitSection from './components/BenefitSection';
import About from "./Pages/About";
import Contact from "./Pages/contact";
import Footer from "./components/Footer";

library.add(faPhone, faArrowUpRightFromSquare);

export default function App() {
  return (
    <BrowserRouter>
      <div className="page">
        <Navbar />
        <main>
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <ContactForm />
                  <BenefitSection />
                </>
              }
            />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}