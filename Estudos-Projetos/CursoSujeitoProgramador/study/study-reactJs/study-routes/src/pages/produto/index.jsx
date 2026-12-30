import { useParams, Outlet } from "react-router";


export function Produto() {
  const { id } = useParams();

  return (
    <div>
      <h1>Detalhe do produto: {id}</h1>

      <br /><hr />

      <Outlet />
    </div>
  )
}