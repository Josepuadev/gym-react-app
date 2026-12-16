import { Routes, Route } from 'react-router'
import Layout from './components/Layout.jsx'
import PantallaInicio from './pages/PantallaInicio.jsx'
import PantallaRutinas from './pages/PantallaRutinas.jsx'
import PantallaRutina from './pages/PantallaRutina.jsx'
import PantallaEntrenamiento from './pages/PantallaEntrenamiento.jsx'

function App() {
    return (
        <Routes>
            {/* Rutas CON barra inferior (dentro del Layout) */}
            <Route element={<Layout />}>
                <Route index element={<PantallaInicio />} />
                <Route path="rutinas" element={<PantallaRutinas />} />
                <Route path="rutinas/:id" element={<PantallaRutina />} />
                <Route path="*" element={<p className="pt-10 text-center">Página no encontrada</p>} />
            </Route>

            {/*
                Ruta SIN barra inferior: al estar FUERA del Layout, no se pinta
                ni el <main> ni la BarraNavegacion. Pantalla completa para entrenar.
            */}
            <Route path="rutinas/:id/entrenar" element={<PantallaEntrenamiento />} />
        </Routes>
    )
}

export default App