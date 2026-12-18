import { useState } from 'react'
import FilaSerie, { CabeceraSeries } from './FilaSerie.jsx'
import ModalPantallaCompleta from './ModalPantallaCompleta.jsx'
import EditorNotas from './EditorNotas.jsx'
import { formatearReloj } from '../utils/tiempo.js'

function DetalleEjercicio({
    ejercicio,
    onCambiarSerie,
    onAlternarSerie,
    onBorrarSerie,
    onAgregarSerie,
    onCambiarDescanso,
    onCambiarNotas,
}) {
    /*
        ESTADO LOCAL: si el modal de notas está abierto solo le importa a este
        componente, así que no hace falta subirlo a la pantalla padre.
    */
    const [notasAbiertas, setNotasAbiertas] = useState(false)

    // trim() quita espacios del principio y del final: "   " no cuenta como nota
    const tieneNotas = ejercicio.notasUsuario.trim() !== ''

    return (
        <div className="flex flex-col gap-5">
            {/* ---------- BLOQUE 1: preview ---------- */}
            <div className="flex aspect-video flex-col items-center justify-center rounded-2xl bg-linear-to-br from-tarjeta to-white/10">
                <span className="text-6xl">🏋️</span>
                <p className="mt-2 text-sm text-zinc-400">{ejercicio.grupoMuscular}</p>
                <p className="text-xs text-zinc-600">Vista previa próximamente</p>
            </div>

            {/* ---------- BLOQUE 2: descanso y notas ---------- */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 rounded-full bg-white/5 p-1">
                    <button
                        onClick={() => onCambiarDescanso(-15)}
                        className="h-8 w-8 rounded-full bg-white/5 font-bold"
                        aria-label="Restar 15 segundos de descanso"
                    >
                        −
                    </button>
                    <span className="px-2 text-sm tabular-nums">
                        ⏱ {formatearReloj(ejercicio.descansoSeg)}
                    </span>
                    <button
                        onClick={() => onCambiarDescanso(15)}
                        className="h-8 w-8 rounded-full bg-white/5 font-bold"
                        aria-label="Sumar 15 segundos de descanso"
                    >
                        +
                    </button>
                </div>

                {/* Ahora sí abre el modal. El punto verde indica que ya hay notas escritas */}
                <button onClick={() => setNotasAbiertas(true)} className="chip relative py-2">
                    📝 Notas
                    {tieneNotas && (
                        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-primario" />
                    )}
                </button>
            </div>

            {/* Vista previa de tus notas: line-clamp-2 corta a 2 líneas con "..." */}
            {tieneNotas && (
                <button
                    onClick={() => setNotasAbiertas(true)}
                    className="-mt-2 line-clamp-2 text-left text-sm text-zinc-300"
                >
                    📝 {ejercicio.notasUsuario}
                </button>
            )}

            {ejercicio.notas && (
                <p className="-mt-2 text-sm text-zinc-400">💡 {ejercicio.notas}</p>
            )}

            {/* ---------- BLOQUE 3: series ---------- */}
            <div className="flex flex-col gap-1">
                <CabeceraSeries />
                {ejercicio.series.map((serie, indice) => (
                    <FilaSerie
                        key={serie.id}
                        numero={indice + 1}
                        serie={serie}
                        onCambiar={(campo, valor) => onCambiarSerie(serie.id, campo, valor)}
                        onAlternarHecha={() => onAlternarSerie(serie.id)}
                        onBorrar={() => onBorrarSerie(serie.id)}
                    />
                ))}
                <p className="mt-1 text-center text-xs text-zinc-600">
                    ← Desliza una serie a la izquierda para eliminarla
                </p>
            </div>

            <button
                onClick={onAgregarSerie}
                className="w-full rounded-xl bg-hecho/15 py-3 font-semibold text-hecho active:bg-hecho/25"
            >
                + Agregar serie
            </button>

            {/*
                MODAL DENTRO DE MODAL: en el código está aquí dentro, pero gracias
                al portal se pinta al final del <body>, encima del modal del ejercicio.
                Reutilizamos el mismo modal genérico con OTRO contenido (children).
            */}
            {notasAbiertas && (
                <ModalPantallaCompleta
                    titulo={`Notas · ${ejercicio.nombre}`}
                    onCerrar={() => setNotasAbiertas(false)}
                >
                    <EditorNotas
                        notasRutina={ejercicio.notas}
                        texto={ejercicio.notasUsuario}
                        onCambiar={onCambiarNotas}
                    />
                </ModalPantallaCompleta>
            )}
        </div>
    )
}

export default DetalleEjercicio