import { useState, useRef } from 'react'

const COLUMNAS = 'grid grid-cols-[2.25rem_1fr_4rem_4rem_2.5rem] items-center gap-2'
const UMBRAL_BORRADO = 0.35

export function CabeceraSeries() {
    return (
        <div className={`${COLUMNAS} px-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-zinc-500`}>
            <span className="text-center">Serie</span>
            <span>Anterior</span>
            <span className="text-center">Kg</span>
            <span className="text-center">Reps</span>
            <span className="text-center">✓</span>
        </div>
    )
}

function FilaSerie({ numero, serie, onCambiar, onAlternarHecha, onBorrar }) {
    const { kg, reps, hecha, anterior, sugerencia } = serie

    const [desplazamiento, setDesplazamiento] = useState(0)
    const [arrastrando, setArrastrando] = useState(false)
    const [eliminando, setEliminando] = useState(false)

    const contenedorRef = useRef(null)
    const inicioX = useRef(0)

    function alPresionar(evento) {
        if (evento.target.closest('input, button')) return
        inicioX.current = evento.clientX
        evento.currentTarget.setPointerCapture(evento.pointerId)
        setArrastrando(true)
    }

    function alMover(evento) {
        if (!arrastrando) return
        const diferencia = evento.clientX - inicioX.current
        setDesplazamiento(Math.min(0, diferencia))
    }

    function alSoltar() {
        if (!arrastrando) return
        setArrastrando(false)

        const ancho = contenedorRef.current.offsetWidth
        if (-desplazamiento > ancho * UMBRAL_BORRADO) {
            setEliminando(true)
            setDesplazamiento(-ancho)
        } else {
            setDesplazamiento(0)
        }
    }

    function alCancelar() {
        setArrastrando(false)
        setDesplazamiento(0)
    }

    function alTerminarTransicion(evento) {
        if (evento.target !== evento.currentTarget) return
        if (eliminando) {
            onBorrar()
        }
    }

    const textoAnterior = anterior ? `${anterior.kg}kg × ${anterior.reps}` : '—'

    // Inputs con borde fino de bronce; al marcar la serie se vuelven "planos"
    const claseInput = `w-full rounded-sm border py-1.5 text-center font-numeros text-lg font-semibold outline-none
        placeholder:text-zinc-600 focus:border-primario
        ${hecha ? 'border-transparent bg-transparent' : 'border-acento/20 bg-tarjeta'}`

    return (
        <div ref={contenedorRef} className="relative overflow-hidden rounded-sm">
            {/* Capa trasera en rojo sangre seca, con texto en lugar de emoji */}
            <div
                className="absolute inset-0 flex items-center justify-end bg-peligro pr-4 text-xs font-semibold uppercase tracking-[0.2em] text-hueso"
                style={{ opacity: Math.min(1, -desplazamiento / 60) }}
            >
                Eliminar
            </div>

            <div
                onPointerDown={alPresionar}
                onPointerMove={alMover}
                onPointerUp={alSoltar}
                onPointerCancel={alCancelar}
                onTransitionEnd={alTerminarTransicion}
                style={{ transform: `translateX(${desplazamiento}px)` }}
                className={`relative touch-pan-y bg-fondo ${arrastrando ? '' : 'transition-transform duration-200'}`}
            >
                <div className={`${COLUMNAS} px-1 py-1.5 transition-colors ${hecha ? 'bg-hecho/15' : ''}`}>
                    <span
                        className={`flex h-8 w-8 select-none items-center justify-center font-numeros text-lg font-semibold
                            ${hecha ? 'text-hecho' : 'text-acento'}`}
                    >
                        {numero}
                    </span>

                    <span className="select-none truncate font-numeros text-base text-zinc-500">{textoAnterior}</span>

                    <input
                        type="number"
                        inputMode="decimal"
                        value={kg}
                        placeholder={sugerencia.kg || '-'}
                        onChange={(evento) => onCambiar('kg', evento.target.value)}
                        className={claseInput}
                        aria-label={`Kilos de la serie ${numero}`}
                    />

                    <input
                        type="number"
                        inputMode="numeric"
                        value={reps}
                        placeholder={sugerencia.reps || '-'}
                        onChange={(evento) => onCambiar('reps', evento.target.value)}
                        className={claseInput}
                        aria-label={`Repeticiones de la serie ${numero}`}
                    />

                    {/* Check cuadrado: más sobrio que el círculo */}
                    <button
                        onClick={onAlternarHecha}
                        className={`mx-auto flex h-9 w-9 items-center justify-center rounded-sm font-bold transition-colors
                            ${hecha ? 'bg-hecho text-fondo' : 'border border-acento/30 text-transparent'}`}
                        aria-label={`Marcar serie ${numero} como hecha`}
                    >
                        ✓
                    </button>
                </div>
            </div>
        </div>
    )
}

export default FilaSerie