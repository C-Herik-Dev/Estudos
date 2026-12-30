import { Oferta } from './Oferta.jsx'
import { useState } from 'react'


export default function App() {
  const [cupom, setCupom] = useState("PR1020304050")
  const [user, setUser] = useState("Visitante")

  const idade = 18;

  function resgataCupom() {
    setCupom("CUPOM RESGATADO!")
  }


  return (
    <div>
      <h1>
        Olá, {user === "Visitante" ? "Visitante" : "Assinante"}, Bem vindo a Ofertas Online!
      </h1>

      {cupom && <h4>Cupom primeira compra é: {cupom}</h4>}

      <button onClick={resgataCupom} >
        Resgatar cupom
      </button>

      <button onClick={() => setUser("Matheus")} >
        Acessar
      </button>

      <hr />

      <Oferta
        titulo="Tenis Nike Air Max - 50% OFF"
        valor="R$1.500"
        descricao="Tenis Nike Air Max 90, com conforto e estilo"
        cupom={cupom}
      />

      <hr />

      <Oferta
        titulo="Meia Adidas 5 unid - 10% OFF"
        valor="R$20"
        descricao="Meia Adidas 5 unid, com conforto e estilo"
        cupom={cupom}
      />


      <hr />


      {cupom === "PR1020" ? (
        <strong>Cupom primeira compra: {cupom} </strong>
      ) : (
        <strong>Cupom disponível: {cupom} </strong>
      )}


      {idade >= 18 && (
        <p>Parabéns, vocês pode tirar a CNH</p>
      )}


    </div>
  )
}


