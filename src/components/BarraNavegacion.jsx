/*
    NavLink es un enlace que SABE si su ruta está activa.
    Para navegar dentro de la app usamos NavLink o Link, NUNCA <a href>:
    <a> recargaría la página entera y perderíamos el estado de React.
*/
import { NavLink } from 'react-router'

/*
    Aquí className recibe una FUNCIÓN en lugar de un texto.
    NavLink la llama pasándole { isActive } y usa lo que devuelva.
    La definimos fuera del componente porque no depende de nada de dentro.
*/
function clasesEnlace({ isActive }) {
    const base = 'flex flex-col items-center gap-1 py-3 text-xs font-medium transition-colors'
    return isActive ? `${base} text-primario` : `${base} text-zinc-500`
}

function BarraNavegacion() {
    return (
        // fixed bottom-0 → siempre pegada abajo, como en una app móvil
        <nav className="fixed inset-x-0 bottom-0 border-t border-white/10 bg-tarjeta">
            <div className="mx-auto grid max-w-md grid-cols-2">
                {/*
                    "end" hace que Inicio solo esté activo en "/" exacto.
                    Entrenamientos NO lleva "end": así sigue activo
                    también dentro de /rutinas/2.
                */}
                <NavLink to="/" end className={clasesEnlace}>
                    <span className="text-xl">🏠</span>
                    Inicio
                </NavLink>

                <NavLink to="/rutinas" className={clasesEnlace}>
                    <span className="text-xl">🏋️</span>
                    Entrenamientos
                </NavLink>
            </div>
        </nav>
    )
}

export default BarraNavegacion