import { useState, useRef } from 'react'

const COLUMNAS = 'grid grid-cols-[2.25rem_1fr_4rem_4rem_2.5rem] items-center gap-2'

// Fracción del ancho que hay que arrastrar para borrar (0.35 = 35 %)
const UMBRAL_BORRADO = 0.35

export function CabeceraSeries() {
    return (
        <div className={`${COLUMNAS} px-1 text-[11px] font-semibold uppercase text-zinc-500`}>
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

    /*
        ESTADO: cosas que cambian lo que se VE, así que deben provocar re-render.
        - desplazamiento: píxeles que se ha movido la fila (0 o negativo)
        - arrastrando: si el dedo está pegado (mientras dura, sin transición)
        - eliminando: si ya hemos decidido borrarla (falta la animación de salida)
    */
    const [desplazamiento, setDesplazamiento] = useState(0)
    const [arrastrando, setArrastrando] = useState(false)
    const [eliminando, setEliminando] = useState(false)

    /*
        useRef USO 1: referencia a un elemento del DOM.
        Al poner ref={contenedorRef} en el JSX, React guarda en
        contenedorRef.current el <div> real, y así podemos medir su ancho.
    */
    const contenedorRef = useRef(null)

    /*
        useRef USO 2: guardar un valor que NO se pinta.
        Cambiar inicioX.current no provoca re-render, y no hace falta:
        solo lo usamos para calcular cuánto se ha movido el dedo.
    */
    const inicioX = useRef(0)

    function alPresionar(evento) {
        // closest() busca hacia arriba en el árbol: si se ha tocado un input o botón, no hacemos nada
        if (evento.target.closest('input, button')) return

        inicioX.current = evento.clientX   // posición X del dedo en la pantalla

        /*
            setPointerCapture: aunque el dedo salga de la fila, seguimos
            recibiendo sus eventos hasta que lo suelte. Sin esto, al arrastrar
            rápido perderíamos el gesto.
        */
        evento.currentTarget.setPointerCapture(evento.pointerId)
        setArrastrando(true)
    }

    function alMover(evento) {
        if (!arrastrando) return

        const diferencia = evento.clientX - inicioX.current
        // Math.min(0, x): solo permitimos ir a la izquierda (valores negativos)
        setDesplazamiento(Math.min(0, diferencia))
    }

    function alSoltar() {
        if (!arrastrando) return
        setArrastrando(false)

        const ancho = contenedorRef.current.offsetWidth

        if (-desplazamiento > ancho * UMBRAL_BORRADO) {
            // Supera el umbral: sale por completo hacia la izquierda...
            setEliminando(true)
            setDesplazamiento(-ancho)
        } else {
            // ...si no, vuelve a su sitio
            setDesplazamiento(0)
        }
    }

    // El navegador cancela el gesto, por ejemplo si el usuario empieza a hacer scroll vertical
    function alCancelar() {
        setArrastrando(false)
        setDesplazamiento(0)
    }

    /*
        Mismo truco que en el modal: esperamos a que termine la animación
        (en este caso una "transition") antes de avisar al padre para que la borre.
    */
    function alTerminarTransicion(evento) {
        if (evento.target !== evento.currentTarget) return
        if (eliminando) {
            onBorrar()
        }
    }

    const textoAnterior = anterior ? `${anterior.kg}kg × ${anterior.reps}` : '—'

    const claseInput = `w-full rounded-lg py-2 text-center font-semibold outline-none
        placeholder:text-zinc-600 focus:ring-2 focus:ring-acento
        ${hecha ? 'bg-transparent' : 'bg-white/5'}`

    return (
        // CAPA EXTERIOR: recorta lo que se sale (overflow-hidden) y sirve de referencia para medir
        <div ref={contenedorRef} className="relative overflow-hidden rounded-xl">
            {/*
                CAPA TRASERA (roja): se va viendo a medida que la fila se desplaza.
                La opacidad crece con el desplazamiento para que en reposo no asome ningún borde rojo.
            */}
            <div
                className="absolute inset-0 flex items-center justify-end rounded-xl bg-red-500 pr-4 text-sm font-semibold text-white"
                style={{ opacity: Math.min(1, -desplazamiento / 60) }}
            >
                🗑 Eliminar
            </div>

            {/*
                CAPA DELANTERA: la fila de verdad, que sigue al dedo.
                - bg-fondo: tiene que ser OPACA para tapar la capa roja.
                - touch-pan-y: el scroll vertical sigue funcionando y el horizontal es nuestro.
                - Sin transición mientras arrastras (sigue al dedo al momento);
                  con transición al soltar (vuelve o sale de forma suave).
            */}
            <div
                onPointerDown={alPresionar}
                onPointerMove={alMover}
                onPointerUp={alSoltar}
                onPointerCancel={alCancelar}
                onTransitionEnd={alTerminarTransicion}
                style={{ transform: `translateX(${desplazamiento}px)` }}
                className={`relative touch-pan-y bg-fondo ${arrastrando ? '' : 'transition-transform duration-200'}`}
            >
                <div className={`${COLUMNAS} rounded-xl px-1 py-1.5 transition-colors ${hecha ? 'bg-hecho/15' : ''}`}>
                    {/* select-none: al arrastrar con el ratón no se selecciona el texto */}
                    <span className="flex h-8 w-8 select-none items-center justify-center rounded-lg bg-white/5 text-sm font-semibold">
                        {numero}
                    </span>

                    <span className="select-none truncate text-sm text-zinc-500">{textoAnterior}</span>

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

                    <button
                        onClick={onAlternarHecha}
                        className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full font-bold transition-colors
                            ${hecha ? 'bg-hecho text-white' : 'border-2 border-white/15 text-transparent'}`}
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