import { useState } from 'react'
import FilaSerie, { CabeceraSeries } from './FilaSerie.jsx'
import ModalPantallaCompleta from './ModalPantallaCompleta.jsx'
import EditorNotas from './EditorNotas.jsx'
import { EscudoLambda, Laurel } from './Iconos.jsx'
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
    const [notasAbiertas, setNotasAbiertas] = useState(false)

    const tieneNotas = ejercicio.notasUsuario.trim() !== ''
    // every(): true solo si TODAS las series cumplen la condición
    const completado = ejercicio.series.length > 0 && ejercicio.series.every((serie) => serie.hecha)

    return (
        <div className="flex flex-col gap-6">
            {/*
                ---------- PREVIEW: panel de ánfora ----------
                Terracota con el escudo en negro (como la cerámica de "figuras negras")
                y una greca arriba y abajo, igual que las franjas de los vasos griegos.
                Aquí irá la ilustración del ejercicio.
            */}
            <div className="rounded-sm bg-primario py-2 text-fondo">
                <div className="greca text-fondo/60" />
                <div className="flex aspect-[16/8] flex-col items-center justify-center">
                    <EscudoLambda className="h-16 w-16" />
                    <p className="titulo mt-3 text-sm tracking-[0.3em]">{ejercicio.grupoMuscular}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.2em] opacity-60">Ilustración próximamente</p>
                </div>
                <div className="greca text-fondo/60" />
            </div>

            {/* ---------- DESCANSO Y NOTAS ---------- */}
            <div className="flex items-center justify-between gap-3">
                <div className="flex items-center rounded-sm border border-acento/25">
                    <button
                        onClick={() => onCambiarDescanso(-15)}
                        className="h-11 w-10 text-lg text-acento"
                        aria-label="Restar 15 segundos de descanso"
                    >
                        −
                    </button>
                    <div className="px-2 text-center">
                        <p className="text-[9px] uppercase tracking-[0.2em] text-zinc-500">Descanso</p>
                        <p className="font-numeros text-lg font-semibold leading-none tabular-nums">
                            {formatearReloj(ejercicio.descansoSeg)}
                        </p>
                    </div>
                    <button
                        onClick={() => onCambiarDescanso(15)}
                        className="h-11 w-10 text-lg text-acento"
                        aria-label="Sumar 15 segundos de descanso"
                    >
                        +
                    </button>
                </div>

                <button onClick={() => setNotasAbiertas(true)} className="chip relative py-2">
                    Notas
                    {tieneNotas && (
                        <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-primario" />
                    )}
                </button>
            </div>

            {/* Notas: las tuyas y las de la rutina, como citas en cursiva */}
            {(tieneNotas || ejercicio.notas) && (
                <div className="-mt-2 flex flex-col gap-2">
                    {tieneNotas && (
                        <button
                            onClick={() => setNotasAbiertas(true)}
                            className="line-clamp-2 border-l-2 border-primario/70 pl-3 text-left text-sm italic text-zinc-300"
                        >
                            {ejercicio.notasUsuario}
                        </button>
                    )}
                    {ejercicio.notas && (
                        <p className="border-l-2 border-acento/50 pl-3 text-sm italic text-zinc-400">
                            {ejercicio.notas}
                        </p>
                    )}
                </div>
            )}

            {/* Aviso de ejercicio completado */}
            {completado && (
                <div className="flex items-center justify-center gap-3 text-hecho">
                    <Laurel className="h-8 w-8" />
                    <span className="titulo text-xs tracking-[0.25em]">Ejercicio completado</span>
                    <Laurel className="h-8 w-8" />
                </div>
            )}

            {/* ---------- SERIES ---------- */}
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
                <p className="mt-2 text-center text-[11px] text-zinc-600">
                    ← Desliza una serie a la izquierda para eliminarla
                </p>
            </div>

            <button
                onClick={onAgregarSerie}
                className="titulo w-full rounded-sm border border-dashed border-acento/30 py-3 text-xs tracking-[0.2em] text-acento active:bg-acento/10"
            >
                + Agregar serie
            </button>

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