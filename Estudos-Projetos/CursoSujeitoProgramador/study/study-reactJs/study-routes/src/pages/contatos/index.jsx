import { Link } from "react-router";


export function Contatos() {
  return (
    <div>
      <h1>Bem vindo a página contatos</h1>
      <h3>Telefone: (xx) 12939123921</h3>

      <br />
      <Link to="/">
        Ir para home
      </Link>
      <br />
      <Link to="/sobre">
        Ir para Sobre
      </Link>
    </div>
  )
}