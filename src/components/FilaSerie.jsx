/*
    Clases de la rejilla, compartidas por la cabecera y las filas para que
    las columnas queden alineadas. grid-cols-[2rem_1fr_...] es una rejilla
    con anchos a medida: cada valor separado por _ es una columna.
    Columnas: nº | objetivo | kg | reps | ✓ | ✕
*/
const COLUMNAS = 'grid grid-cols-[2rem_1fr_3.5rem_3.5rem_2.25rem_1.75rem] items-center gap-1.5'

/*
    Un archivo puede exportar VARIOS componentes:
    uno por defecto (FilaSerie) y otros con nombre (CabeceraSeries).
*/
export function CabeceraSeries() {
    return (
        <div className={`${COLUMNAS} px-1 text-[11px] font-semibold uppercase text-zinc-500`}>
            <span className="text-center">Serie</span>
            <span>Objetivo</span>
            <span className="text-center">Kg</span>
            <span className="text-center">Reps</span>
            <span className="text-center">✓</span>
            <span />
        </div>
    )
}

/*
    Este componente NO tiene estado propio: solo pinta lo que recibe
    y avisa al padre con las funciones onCambiar, onAlternarHecha y onBorrar.
    Por convención, las props que son funciones de evento empiezan por "on".
*/
function FilaSerie({ numero, serie, objetivo, onCambiar, onAlternarHecha, onBorrar }) {
    const { kg, reps, hecha } = serie

    // Texto de la columna "Objetivo": "60kg × 8-10", o solo "Al fallo" si es peso corporal
    const textoObjetivo = objetivo.kg === null
        ? objetivo.reps
        : `${objetivo.kg}kg × ${objetivo.reps}`

    // CLASES CONDICIONALES: montamos el texto de clases según el estado de la serie
    const claseInput = `w-full rounded-lg py-1.5 text-center font-semibold outline-none
        placeholder:text-zinc-600 focus:ring-2 focus:ring-acento
        ${hecha ? 'bg-transparent' : 'bg-white/5'}`

    return (
        <div className={`${COLUMNAS} rounded-lg px-1 py-1.5 transition-colors ${hecha ? 'bg-hecho/15' : ''}`}>
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-white/5 text-sm font-semibold">
                {numero}
            </span>

            <span className="truncate text-xs text-zinc-500">{textoObjetivo}</span>

            {/*
                INPUT CONTROLADO: su valor SIEMPRE sale del estado (value={kg}).
                Cuando el usuario escribe, onChange nos da el texto nuevo en
                evento.target.value y se lo pasamos al padre, que actualiza el estado.
                El placeholder (texto gris) muestra el valor objetivo como pista.
                inputMode="decimal" saca el teclado numérico en el móvil.
            */}
            <input
                type="number"
                inputMode="decimal"
                value={kg}
                placeholder={objetivo.kg ?? '-'}
                onChange={(evento) => onCambiar('kg', evento.target.value)}
                className={claseInput}
                aria-label={`Kilos de la serie ${numero}`}
            />

            <input
                type="number"
                inputMode="numeric"
                value={reps}
                placeholder={parseInt(objetivo.reps) || '-'}
                onChange={(evento) => onCambiar('reps', evento.target.value)}
                className={claseInput}
                aria-label={`Repeticiones de la serie ${numero}`}
            />

            {/* Botón ✓: verde si la serie está hecha, gris si no */}
            <button
                onClick={onAlternarHecha}
                className={`flex h-8 w-8 items-center justify-center rounded-lg font-bold transition-colors
                    ${hecha ? 'bg-hecho text-white' : 'bg-white/5 text-zinc-500'}`}
                aria-label="Marcar serie como hecha"
            >
                ✓
            </button>

            <button
                onClick={onBorrar}
                className="text-zinc-600 hover:text-red-400"
                aria-label={`Borrar serie ${numero}`}
            >
                ✕
            </button>
        </div>
    )
}

export default FilaSerie