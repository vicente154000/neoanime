export default function Pagination({ page, hasPrev, hasNext, onPrev, onNext }) {
  // TODO: Botones de paginación
  return (
    <div className="pagination">
      <button onClick={onPrev} disabled={!hasPrev}>
        Anterior
      </button>
      <span className="paginaActual">Página {page}</span>
      <button onClick={onNext} disabled={!hasNext}>
        Siguiente
      </button>
    </div>
  )
}
