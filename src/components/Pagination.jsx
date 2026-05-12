export default function Pagination({ page, hasPrev, hasNext, onPrev, onNext }) {
  return (
    <nav className="pagination" aria-label="Paginación">
      <button
        type="button"
        className="paginationBtn"
        onClick={onPrev}
        disabled={!hasPrev}
        aria-label="Página anterior"
      >
        ← Anterior
      </button>
      <span className="paginationPage" aria-current="page">
        Página {page}
      </span>
      <button
        type="button"
        className="paginationBtn"
        onClick={onNext}
        disabled={!hasNext}
        aria-label="Página siguiente"
      >
        Siguiente →
      </button>
    </nav>
  )
}
