import { Link } from 'react-router'

/*
    Toda la tarjeta es un <Link>: al pulsarla, la URL pasa a /rutinas/ID
    y React Router pinta PantallaRutina.
*/
function TarjetaRutina({ rutina }) {
    return (
        <Link
            // Template string: construimos la URL con el id de la rutina
            to={`/rutinas/${rutina.id}`}
            className="block rounded-2xl bg-tarjeta p-4 transition active:scale-[0.98]"
        >
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-primario">
                        {rutina.nivel}
                    </p>
                    <h2 className="mt-1 text-lg font-bold">{rutina.nombre}</h2>
                </div>
                <span className="text-2xl text-zinc-500">›</span>
            </div>

            <div className="mt-3 flex gap-2">
                <span className="chip">⏱ {rutina.duracionMin} min</span>
                <span className="chip">🏋️ {rutina.ejercicios.length} ejercicios</span>
            </div>
        </Link>
    )
}

export default TarjetaRutina