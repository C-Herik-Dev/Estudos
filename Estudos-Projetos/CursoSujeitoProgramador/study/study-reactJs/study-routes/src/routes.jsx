import { BrowserRouter, Routes, Route } from "react-router";
import { Home } from "./pages/home"
import { Contatos } from "./pages/contatos"
import { Sobre } from "./pages/sobre"
export function RoutesApp(){
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/contatos" element={<Contatos/>}/>
        <Route path="/sobre" element={<Sobre/>}/>
      </Routes>
    </BrowserRouter>
  )
}