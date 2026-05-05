import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="appShell">
      <div className="appFrame">
        <header className="topBar" role="banner">
          <NavLink to="/" className="topBrand" aria-label="Ir a inicio">
            <span className="topBrandText">NEOANIME</span>
          </NavLink>

          <NavLink
            to="/anime"
            className="topAction"
            aria-label="Buscar y explorar"
          >
          <span className="searchIcon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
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
          </NavLink>
        </header>

        <main className="appContent" role="main">
          <Outlet />
        </main>

        <nav className="bottomNavWrap" aria-label="Navegacion inferior">
          <div className="bottomNav">
            <NavLink to="/" end className="bottomNavItem">
              🏠
              <span>HOME</span>
            </NavLink>

            <NavLink to="/anime" className="bottomNavItem">
              🔎
              <span>BROWSE</span>
            </NavLink>

            <NavLink to="/anime/profile" className="bottomNavItem">
              👤
              <span>PROFILE</span>
            </NavLink>
          </div>
        </nav>
      </div>
    </div>
  );
}
