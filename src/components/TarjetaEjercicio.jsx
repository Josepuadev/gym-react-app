import { aRomano } from '../utils/romanos.js'

function Dato({ etiqueta, valor }) {
    return (
        // Una línea de bronce encima de cada dato, en vez de cajas de color
        <div className="border-t border-acento/20 pt-2">
            <p className="font-numeros text-xl font-semibold">{valor}</p>
            <p className="text-[10px] uppercase tracking-[0.15em] text-zinc-500">{etiqueta}</p>
        </div>
    )
}

function TarjetaEjercicio({ ejercicio, numero }) {
    const { nombre, grupoMuscular, series, repeticiones, pesoKg, descansoSeg, notas } = ejercicio
    const textoPeso = pesoKg === null ? 'Corporal' : `${pesoKg} kg`

    return (
        <article className="rounded-sm border border-acento/15 bg-tarjeta p-4">
            {/* items-baseline: alinea el número romano y el nombre por la línea base del texto */}
            <div className="flex items-baseline gap-4">
                <span className="titulo min-w-8 shrink-0 text-lg text-primario">{aRomano(numero)}</span>
                <div className="min-w-0 flex-1">
                    <h2 className="font-semibold leading-tight">{nombre}</h2>
                    <p className="text-xs text-zinc-500">{grupoMuscular}</p>
                </div>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-3">
                <Dato etiqueta="Series" valor={series} />
                <Dato etiqueta="Reps" valor={repeticiones} />
                <Dato etiqueta="Peso" valor={textoPeso} />
                <Dato etiqueta="Descanso" valor={`${descansoSeg}s`} />
            </div>

            {/* Sin emoji: una cita en cursiva con línea de bronce */}
            {notas && (
                <p className="mt-4 border-l-2 border-acento/60 pl-3 text-xs italic leading-relaxed text-zinc-400">
                    {notas}
                </p>
            )}
        </article>
    )
}

export default TarjetaEjercicio