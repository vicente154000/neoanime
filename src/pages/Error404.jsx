import { NavLink } from 'react-router-dom'

export default function Error404() {
  return (
    <div className="errorPage">
      <h1>404</h1>
      <p>Página no encontrada</p>
      <NavLink to="/">Volver al inicio</NavLink>
    </div>
  )
}
