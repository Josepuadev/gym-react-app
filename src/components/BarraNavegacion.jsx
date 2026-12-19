import { NavLink } from 'react-router'
import { IconoTemplo, EscudoLambda } from './Iconos.jsx'

function clasesEnlace({ isActive }) {
    const base = 'relative flex flex-col items-center gap-1 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors'
    return isActive ? `${base} text-primario` : `${base} text-zinc-500`
}

function BarraNavegacion() {
    return (
        /*
            pb-[env(safe-area-inset-bottom)]: deja hueco para la barra de gestos
            del iPhone. Es una variable que da el propio navegador del móvil.
        */
        <nav className="fixed inset-x-0 bottom-0 z-20 bg-fondo/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
            {/* La greca como borde superior. text-acento/40 = bronce al 40 % */}
            <div className="greca text-acento/40" />

            <div className="mx-auto grid max-w-md grid-cols-2">
                <NavLink to="/" end className={clasesEnlace}>
                    {/*
                        NavLink también acepta una FUNCIÓN como children.
                        Recibe { isActive } y devuelve el contenido, así que
                        podemos pintar cosas distintas cuando el enlace está activo.
                    */}
                    {({ isActive }) => (
                        <>
                            {/* Línea terracota encima del enlace activo */}
                            {isActive && <span className="absolute inset-x-10 top-0 h-0.5 bg-primario" />}
                            <IconoTemplo className="h-6 w-6" />
                            Ágora
                        </>
                    )}
                </NavLink>

                <NavLink to="/rutinas" className={clasesEnlace}>
                    {({ isActive }) => (
                        <>
                            {isActive && <span className="absolute inset-x-10 top-0 h-0.5 bg-primario" />}
                            <EscudoLambda className="h-6 w-6" />
                            Agogé
                        </>
                    )}
                </NavLink>
            </div>
        </nav>
    )
}

export default BarraNavegacion