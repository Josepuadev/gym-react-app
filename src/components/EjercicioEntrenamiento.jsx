// Importamos el componente por defecto Y el componente con nombre del mismo archivo
import FilaSerie, { CabeceraSeries } from './FilaSerie.jsx'
import { formatearDuracion } from '../utils/tiempo.js'

/*
    Pinta un ejercicio con todas sus series.
    Tampoco tiene estado: recibe el ejercicio y 4 funciones del padre.
*/
function EjercicioEntrenamiento({ ejercicio, onCambiarSerie, onAlternarSerie, onBorrarSerie, onAgregarSerie }) {
    return (
        <article className="border-b border-white/10 py-5">
            {/* ---------- Cabecera del ejercicio ---------- */}
            <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/5 text-xl">
                    🏋️
                </span>
                <div>
                    <h2 className="font-semibold text-acento">{ejercicio.nombre}</h2>
                    <p className="text-xs text-zinc-400">{ejercicio.grupoMuscular}</p>
                </div>
            </div>

            <div className="mt-3">
                <span className="chip">⏱ Descanso: {formatearDuracion(ejercicio.descansoSeg)}</span>
            </div>

            {ejercicio.notas && (
                <p className="mt-3 text-sm text-zinc-300">📝 {ejercicio.notas}</p>
            )}

            {/* ---------- Tabla de series ---------- */}
            <div className="mt-4">
                <CabeceraSeries />
            </div>

            <div className="mt-1 flex flex-col gap-1">
                {ejercicio.series.map((serie, indice) => (
                    <FilaSerie
                        key={serie.id}
                        numero={indice + 1}
                        serie={serie}
                        objetivo={ejercicio.objetivo}
                        /*
                            Cada fila solo sabe decir "cámbiame" o "bórrame".
                            Aquí añadimos QUÉ serie es (serie.id) antes de pasárselo
                            al padre. Por eso envolvemos cada función en una flecha.
                        */
                        onCambiar={(campo, valor) => onCambiarSerie(serie.id, campo, valor)}
                        onAlternarHecha={() => onAlternarSerie(serie.id)}
                        onBorrar={() => onBorrarSerie(serie.id)}
                    />
                ))}
            </div>

            <button
                onClick={onAgregarSerie}
                className="mt-3 w-full rounded-xl bg-white/5 py-2.5 text-sm font-semibold active:bg-white/10"
            >
                + Añadir serie
            </button>
        </article>
    )
}

export default EjercicioEntrenamiento