import { BrowserRouter, Routes, Route } from "react-router";
import { Home } from './pages/home/index'
import { Contatos } from './pages/contatos/index'
import { Sobre } from './pages/sobre/index'
import { NotFound } from './pages/not-found/index'
import { Produto } from './pages/produto/index'
import { Descricao } from './pages/produto/descricao/index'
import { Avalicao } from './pages/produto/avaliacao/index'



export function RoutesApp() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contatos" element={<Contatos />} />
        <Route path="/sobre" element={<Sobre />} />

        <Route path="/produto/:id" element={<Produto />} >
          <Route index element={<Descricao />} />
          <Route path="avaliacao" element={<Avalicao />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}