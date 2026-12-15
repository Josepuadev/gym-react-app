import { Routes, Route } from 'react-router'
import Layout from './components/Layout.jsx'
import PantallaInicio from './pages/PantallaInicio.jsx'
import PantallaRutinas from './pages/PantallaRutinas.jsx'
import PantallaRutina from './pages/PantallaRutina.jsx'

/*
    App ya no pinta una pantalla fija: ahora es el "mapa" de la app.
    <Routes> mira la URL actual y pinta la primera <Route> que encaje.
*/
function App() {
    return (
        <Routes>
            {/*
                RUTA LAYOUT: no tiene "path", así que siempre encaja.
                Pinta <Layout /> (con la barra inferior) y, dentro de él,
                la ruta HIJA que coincida con la URL.
            */}
            <Route element={<Layout />}>
                {/* "index" = la ruta por defecto del padre, es decir "/" */}
                <Route index element={<PantallaInicio />} />

                <Route path="rutinas" element={<PantallaRutinas />} />

                {/*
                    ":id" es un PARÁMETRO DINÁMICO: encaja con /rutinas/1,
                    /rutinas/2... y la pantalla podrá leer ese valor.
                    Una sola ruta sirve para todas las rutinas: adiós al hardcodeo.
                */}
                <Route path="rutinas/:id" element={<PantallaRutina />} />

                {/* "*" encaja con cualquier URL que no exista: página 404 sencilla */}
                <Route path="*" element={<p className="pt-10 text-center">Página no encontrada</p>} />
            </Route>
        </Routes>
    )
}

export default App