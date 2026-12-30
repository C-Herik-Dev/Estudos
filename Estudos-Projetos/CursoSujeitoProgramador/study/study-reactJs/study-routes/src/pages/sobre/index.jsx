import { Link, useNavigate } from "react-router";

export function Sobre() {

  let navigate = useNavigate();

  function navegaPagina() {
    navigate('/contatos')
  }

  return (
    <div>
      <h1>Bem vindo a Sobre</h1>
      <p>Sobre a empresa teste 123 aqui vai toda descrição</p>

      <br />

      <Link to="/">
        Ir para Home
      </Link>
      <br />

      <button onClick={navegaPagina}>
        Ir para pagina Contatos
      </button>
    </div>
  )
}