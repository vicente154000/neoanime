import { Link, useNavigate } from "react-router-dom";

export default function Home() {
  // TODO: Página de inicio con trending, featured, géneros
  return (
    <div className="stack">
      <section aria-label="Buscador">
        <div className="searchInputWrap">
          <span className="searchIcon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
              {/* Diseño de logo con SVG*/} 
              <path
                d="M10.5 18.5a8 8 0 1 1 0-16 8 8 0 0 1 0 16Z"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M16.7 16.7 21 21"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <input
            className="searchInput"
            placeholder="Search titles, characters, or studios..."
            
          />
        </div>

        <div className="chipRow" aria-label="Categorías" style={{ marginTop: 24 }}>
          
        </div>
      </section>

      <section aria-label="Trending">
        <div className="sectionTitle">
          <span className="sectionTitleBar" aria-hidden="true" />
          <span className="sectionTitleText">TENDENCIAS ACTUALES</span>
        </div>
      </section>

      <section aria-label="Featured titles">
        <div className="sectionRow">
          <div className="sectionTitleText">TITULOS DESTACADOS</div>
          <Link className="linkTiny" to="/anime">
            EXPLORAR TODO
          </Link>
        </div>
      </section>

      <section aria-label="Discover by genre">
        <div className="sectionTitleText">DESCUBRIR POR GENERO</div>
        
      </section>

    </div>
  )
}
