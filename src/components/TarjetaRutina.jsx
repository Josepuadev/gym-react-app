import { Link } from 'react-router'

/*
    destacada = false → prop opcional con valor por defecto.
    Al usarla basta con escribir <TarjetaRutina destacada />:
    una prop sin valor equivale a destacada={true}.
*/
function TarjetaRutina({ rutina, destacada = false }) {
    return (
        <Link
            to={`/rutinas/${rutina.id}`}
            /*
                "group" marca este elemento como GRUPO: los hijos pueden
                reaccionar a su hover con group-hover:...
                Esquinas casi rectas (rounded-sm): más sobrio y "de piedra".
            */
            className={`group block rounded-sm border bg-tarjeta p-5 transition active:scale-[0.99]
                ${destacada ? 'border-primario/50' : 'border-acento/15'}`}
        >
            <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                    <p className="etiqueta">{rutina.nivel}</p>
                    <h2 className="titulo mt-2 text-lg leading-tight">{rutina.nombre}</h2>
                </div>

                {/* La flecha se mueve un poco a la derecha al pasar el ratón por la tarjeta */}
                <span className="mt-1 text-xl text-acento transition-transform group-hover:translate-x-1">→</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
                <span className="chip">{rutina.duracionMin} min</span>
                <span className="chip">{rutina.ejercicios.length} ejercicios</span>
            </div>
        </Link>
    )
}

export default TarjetaRutina