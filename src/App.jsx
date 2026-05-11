import { Routes, Route } from "react-router-dom"
import Layout from "./components/Layout"
import Inicio from "./pages/inicio"
import Contacto from "./pages/contacto"
import Productos from "./pages/productos"
import ProductosHombre from "./pages/productosHombre"
import ProductosMujer from "./pages/productosMujer"
import "./App.css"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        
        <Route index element={<Inicio />} />
        <Route path="contacto" element={<Contacto />} />

        <Route path="productos" element={<Productos />}>
          
          <Route index element={<h2>Selecciona Hombre o Mujer</h2>} />

          <Route path="hombre" element={<ProductosHombre />} />
          <Route path="mujer" element={<ProductosMujer />} />

        </Route>

      </Route>
    </Routes>
  )
}