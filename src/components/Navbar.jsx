import { Link } from "react-router-dom"

export default function Navbar() {
  return (
    <nav>
      <ul>
        <li>
          <Link to="/">Inicio</Link>
        </li>

        <li>
          <Link to="/contacto">Contacto</Link>
        </li>

        <li>
          <Link to="/productos">Productos</Link>
        </li>
      </ul>
    </nav>
  )
}