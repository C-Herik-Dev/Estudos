import { useParams } from "react-router";

export function Avalicao() {
  const { id } = useParams();

  return (
    <div>
      <h3>Avaliação do produto</h3>
      <p>Este produto esta com 5 estrelas de avaliação</p>
      <p>Id da avaliação: {id} </p>
    </div>
  )
}