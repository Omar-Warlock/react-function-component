import Footer from "./components/shared/Footer";
import Navbar from "./components/shared/Navbar";
import Home from "./components/pages/Home";
import { Route, Routes } from "react-router-dom";
import About from "./components/pages/About";
import Contact from "./components/pages/Contact";
import NotMatch from "./components/error404/NotMatch";
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        {/**/}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        {/*Not Match Component*/}
        <Route path="*" element={<NotMatch />} />
      </Routes>
      {/* Routing 
    React Router Dom 
    */}
      <Footer />
    </>
  );
}

export default App;
