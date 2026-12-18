/*
    Una fila del listado de ejercicios (los bloques amarillos del boceto).
    Muestra el progreso y, al pulsarla, avisa al padre para abrir el modal.
*/
function ItemEjercicio({ ejercicio, onAbrir }) {
    // Datos derivados: no hace falta guardarlos en estado
    const total = ejercicio.series.length
    const hechas = ejercicio.series.filter((serie) => serie.hecha).length
    const completado = total > 0 && hechas === total

    // Porcentaje para la barra de progreso (evitamos dividir entre 0)
    const porcentaje = total > 0 ? (hechas / total) * 100 : 0

    return (
        <button
            onClick={onAbrir}
            className="w-full rounded-2xl bg-tarjeta p-4 text-left transition active:scale-[0.98]"
        >
            <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/5 text-xl">
                    {completado ? '✅' : '🏋️'}
                </span>

                <div className="min-w-0 flex-1">
                    <h2 className="truncate font-semibold">{ejercicio.nombre}</h2>
                    <p className="text-xs text-zinc-400">
                        {ejercicio.grupoMuscular} · {hechas}/{total} series
                    </p>
                </div>

                <span className="text-2xl text-zinc-500">›</span>
            </div>

            {/*
                Barra de progreso: el ancho se calcula en JavaScript, así que va
                en "style" (un objeto JS), porque Tailwind no conoce el valor de antemano.
            */}
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/5">
                <div
                    className="h-full rounded-full bg-hecho transition-all"
                    style={{ width: `${porcentaje}%` }}
                />
            </div>
        </button>
    )
}

export default ItemEjercicio