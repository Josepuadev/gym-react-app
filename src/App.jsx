/*
    Vite permite importar un .json directamente: "rutinas" ya es
    un array de JavaScript normal, sin hacer fetch ni nada.
*/
import rutinas from './data/rutinas.json'
import PantallaRutina from './pages/PantallaRutina.jsx'

/*
    App es el componente RAÍZ: el primero que se pinta.
    Más adelante aquí decidiremos qué pantalla mostrar (login, dashboard...).
    Por ahora, a mano, mostramos la primera rutina del JSON.
*/
function App() {
    // Cambia el 0 por 1 o 2 y guarda: verás las otras rutinas al instante
    const rutinaSeleccionada = rutinas[0]

    // Pasamos la rutina como PROP al componente hijo: rutina={...}
    return <PantallaRutina rutina={rutinaSeleccionada} />
}

export default App