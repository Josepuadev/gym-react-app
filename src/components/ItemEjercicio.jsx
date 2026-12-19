import { aRomano } from '../utils/romanos.js'
import { Laurel } from './Iconos.jsx'

/*
    Ahora recibe también "numero" para mostrarlo en romanos.
*/
function ItemEjercicio({ ejercicio, numero, onAbrir }) {
    const total = ejercicio.series.length
    const hechas = ejercicio.series.filter((serie) => serie.hecha).length
    const completado = total > 0 && hechas === total

    return (
        <button
            onClick={onAbrir}
            className={`group w-full rounded-sm border bg-tarjeta p-4 text-left transition active:scale-[0.99]
                ${completado ? 'border-hecho/40' : 'border-acento/15'}`}
        >
            <div className="flex items-center gap-4">
                {/*
                    Hueco de tamaño fijo: dentro va el número romano o, si el
                    ejercicio está completo, la corona de laurel.
                    Es un ternario con JSX en cada lado.
                */}
                <span className="flex h-10 w-10 shrink-0 items-center justify-center">
                    {completado
                        ? <Laurel className="h-10 w-10 text-hecho" />
                        : <span className="titulo text-lg text-primario">{aRomano(numero)}</span>}
                </span>

                <div className="min-w-0 flex-1">
                    <h2 className="truncate font-semibold">{ejercicio.nombre}</h2>
                    <p className="text-xs text-zinc-500">{ejercicio.grupoMuscular}</p>
                </div>

                <span className={`font-numeros text-lg font-semibold ${completado ? 'text-hecho' : 'text-zinc-400'}`}>
                    {hechas}/{total}
                </span>
                <span className="text-acento transition-transform group-hover:translate-x-1">→</span>
            </div>

            {/*
                Barra SEGMENTADA: un trozo por serie, creada con .map().
                Cada segmento se pinta de oliva cuando su serie está hecha.
                flex-1 hace que todos midan lo mismo, haya 3 series o 6.
            */}
            <div className="mt-4 flex gap-1">
                {ejercicio.series.map((serie) => (
                    <span
                        key={serie.id}
                        className={`h-1 flex-1 rounded-full transition-colors ${serie.hecha ? 'bg-hecho' : 'bg-white/10'}`}
                    />
                ))}
            </div>
        </button>
    )
}

export default ItemEjercicio