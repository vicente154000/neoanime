export default function Pagination({ pagina, tieneAnterior, tieneSiguiente, alAnterior, alSiguiente }) {
  // TODO: Botones de paginación
  return (
    <div className="pagination">
      <button onClick={alAnterior} disabled={!tieneAnterior}>
        Anterior
      </button>
      <span className="paginaActual">Página {pagina}</span>
      <button onClick={alSiguiente} disabled={!tieneSiguiente}>
        Siguiente
      </button>
    </div>
  )
}
