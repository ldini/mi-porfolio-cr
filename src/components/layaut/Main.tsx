import { Route, Routes } from "react-router-dom";
import Contacto from "../page/Contacto";
import Home from "../page/Home";
import Skills from "../page/Skills";

const Main = () => {
  return (
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="*" element={<h1>404 - No existe Pagina</h1>} />
    </Routes>
  );
};

export default Main;