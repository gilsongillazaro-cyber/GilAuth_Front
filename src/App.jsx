import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./routes/login.jsx";
import Cadastro from "./routes/cadastro.jsx";
import Verificar from "./routes/Verificar.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login/>}></Route>
        <Route path="/cadastro" element={<Cadastro/>}></Route>
        <Route path="/auth/verificar" element={<Verificar/>}></Route>
      </Routes>
    </BrowserRouter>
  );
}
export default App;
