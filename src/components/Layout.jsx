import { Outlet, Link } from 'react-router-dom'

export default function Layout() {
    return (
      <div className="appShell">
        <div className="appFrame">
          
          <header className="topBar">
            <Link to="/" className="logo">NEOANIME</Link>
            <Link to="/anime" className="searchIcon">🔍</Link>
          </header>
  
          <main className="appContent">
            <Outlet /> /* Aqui se renderiza Home, Explorar o Detalles */
          </main>
  
          <nav className="bottomNav">
            <Link to="/">HOME</Link>
            <Link to="/anime">BUSCAR</Link>
            <Link to="/anime">PERFIL</Link>
          </nav>
  
        </div>
      </div>
    )
  }
  
