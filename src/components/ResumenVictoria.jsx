import { Laurel } from './Iconos.jsx'
import { formatearDuracion } from '../utils/tiempo.js'

function Dato({ etiqueta, valor }) {
    return (
        <div className="border-t border-acento/20 pt-2">
            <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">{etiqueta}</p>
            <p className="font-numeros text-3xl font-semibold">{valor}</p>
        </div>
    )
}

/*
    Pantalla final del entrenamiento. Solo pinta lo que recibe:
    los cálculos los hace PantallaEntrenamiento.
*/
function ResumenVictoria({ rutina, segundos, volumen, series, ejerciciosCompletados, totalEjercicios, onSalir }) {
    // Si no has hecho ninguna serie, no hay victoria que celebrar
    const hayVictoria = series > 0

    return (
        <div className="flex flex-col items-center pt-6 text-center">
            <Laurel className={`aparecer-laurel h-32 w-32 ${hayVictoria ? 'text-acento' : 'text-zinc-600'}`} />

            {hayVictoria ? (
                <>
                    {/*
                        Νενικήκαμεν ("nenikékamen") = "hemos vencido". Según la leyenda,
                        fue lo que dijo el mensajero que corrió de Maratón a Atenas.
                    */}
                    <p className="etiqueta mt-6" lang="grc">Νενικήκαμεν</p>
                    <h2 className="titulo mt-2 text-4xl text-primario">Victoria</h2>
                    <p className="mt-2 text-sm text-zinc-400">{rutina}</p>
                </>
            ) : (
                <>
                    <h2 className="titulo mt-6 text-3xl">Sin combate</h2>
                    <p className="mt-2 text-sm text-zinc-400">No has completado ninguna serie.</p>
                </>
            )}

            <div className="greca my-8 w-full text-acento/30" />

            <div className="grid w-full grid-cols-2 gap-x-6 gap-y-5 text-left">
                <Dato etiqueta="Duración" valor={formatearDuracion(segundos)} />
                <Dato etiqueta="Volumen" valor={`${volumen.toLocaleString('es-ES')} kg`} />
                <Dato etiqueta="Series" valor={series} />
                <Dato etiqueta="Ejercicios" valor={`${ejerciciosCompletados}/${totalEjercicios}`} />
            </div>

            <button
                onClick={onSalir}
                className="titulo mt-10 w-full rounded-sm bg-primario py-4 tracking-[0.25em] text-fondo"
            >
                Volver a la Agogé
            </button>
            <p className="mt-3 text-xs text-zinc-600">Cierra con ✕ si quieres seguir entrenando</p>
        </div>
    )
}

export default ResumenVictoria