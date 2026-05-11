import { Link, Outlet } from "react-router-dom"

export default function Productos() {
  return (
    <div>
      <h2>Productos</h2>

      <br />

      <Link to="hombre">Hombre</Link>

      <br />
      <br />

      <Link to="mujer">Mujer</Link>

      <Outlet />
    </div>
  )
}