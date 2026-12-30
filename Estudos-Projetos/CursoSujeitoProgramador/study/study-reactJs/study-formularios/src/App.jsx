
import { useState } from 'react'


export default function App() {

  const [nome, setNome] = useState("")
  const [email, setEmail] = useState("")
  const [idade, setIdade] = useState("")

  const [user, setUser] = useState({
    nome: "",
    email: "",
    idade: ""
  })


  function cadastrar(event) {
    event.preventDefault()


    if (idade < 18) {
      alert("Não é possivel cadastrar uma pessoa menor de idade");
      return;
    }

    setUser({
      nome: nome,
      email: email,
      idade: idade
    })
  }

  return (
    <div>
      <h1>
        Olá, Bem vindo
      </h1>


      <form onSubmit={cadastrar}>
        <label>Nome completo:</label>
        <input
          value={nome}
          onChange={(event) => setNome(event.target.value)}
          type="text"
          placeholder="Digite nome completo"
        />

        <br />

        <label>Email:</label>
        <input
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          type="text"
          placeholder="Digite email..."
        />
        <br />

        <label>Idade:</label>
        <input
          value={idade}
          onChange={(event) => setIdade(event.target.value)}
          type="text"
          placeholder="Digite sua idade"
        />

        <br /> <br />

        <button type="submit">
          Cadastrar
        </button>
      </form>


      <br />
      <hr />

      {user.nome && (
        <>
          <h3>Usuário cadastrado</h3>
          <b>Nome: {user.nome}</b> <br />
          <b>Email: {user.email}</b> <br />
          <b>Idade: {user.idade}</b> <br />
        </>
      )}

    </div>
  )
}

export  function FormAction() {

  function buscar(formData) {

    const busca = formData.get('busca')

    alert("VOCÊ está procurando por: " + busca)

  }


  return (
    <div>
      <h1>
        Olá, Bem vindo
      </h1>

      {/* formulario com action */}
      <form action={buscar}>
        <label>Procurando algo?</label>
        <input
          name="busca"
          type="text"
          placeholder="Digite o que está buscando..."
        />

        <br /> <br />

        <button type="submit">
          Buscar
        </button>
      </form>


      <br />
      <hr />



    </div>
  )
}


