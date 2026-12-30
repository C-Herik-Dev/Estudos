export function Oferta({ titulo, valor, descricao, cupom }) {
  return (
    <>
      <h2>{titulo} Valor: {valor}</h2>
      <h3>Descrição:</h3>
      <p>
        {descricao}
      </p>

      {cupom && <b>Cupom: {cupom}</b>}
    </>
  )
}