import { useParams } from "react-router";

export function Descricao() {
  const { id } = useParams();

  return (
    <div>
      <h3>Descrição do produto {id}</h3>
      <p>Detalhes e especificações deste produto....</p>
    </div>
  );
}

