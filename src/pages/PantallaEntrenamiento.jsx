import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router'
import rutinas from '../data/rutinas.json'
import ItemEjercicio from '../components/ItemEjercicio.jsx'
import DetalleEjercicio from '../components/DetalleEjercicio.jsx'
import ModalPantallaCompleta from '../components/ModalPantallaCompleta.jsx'
import TemporizadorDescanso from '../components/TemporizadorDescanso.jsx'
import ResumenVictoria from '../components/ResumenVictoria.jsx'
import { formatearDuracion } from '../utils/tiempo.js'

/* ====================================================================
    FUNCIONES DE AYUDA
==================================================================== */

let contadorId = 0
function nuevoId() {
    contadorId += 1
    return contadorId
}

function crearSerie(sugerencia) {
    return { id: nuevoId(), kg: '', reps: '', hecha: false, anterior: null, sugerencia }
}

function prepararEjercicios(rutina) {
    if (!rutina) return []

    return rutina.ejercicios.map((ejercicio) => {
        const sugerenciaInicial = {
            kg: ejercicio.pesoKg === null ? '' : String(ejercicio.pesoKg),
            reps: String(parseInt(ejercicio.repeticiones) || ''),
        }

        return {
            id: ejercicio.id,
            nombre: ejercicio.nombre,
            grupoMuscular: ejercicio.grupoMuscular,
            descansoSeg: ejercicio.descansoSeg,
            notas: ejercicio.notas,
            notasUsuario: '',
            series: Array.from({ length: ejercicio.series }, () => crearSerie(sugerenciaInicial)),
        }
    })
}

// Pequeño componente para cada dato de la cabecera
function Estadistica({ etiqueta, valor, destacado = false }) {
    return (
        <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">{etiqueta}</p>
            <p className={`font-numeros text-xl font-semibold ${destacado ? 'text-primario' : ''}`}>{valor}</p>
        </div>
    )
}

/* ====================================================================
    COMPONENTE
==================================================================== */

function PantallaEntrenamiento() {
    const { id } = useParams()
    const navigate = useNavigate()
    const rutina = rutinas.find((r) => r.id === Number(id))

    const [ejercicios, setEjercicios] = useState(() => prepararEjercicios(rutina))
    const [segundos, setSegundos] = useState(0)
    const [descanso, setDescanso] = useState(null)
    const [ejercicioAbiertoId, setEjercicioAbiertoId] = useState(null)

    /*
        NUEVO: "foto" del cronómetro al pulsar Terminar.
        null = la victoria no se muestra. Un número = se muestra con esa duración.
        Así un solo estado nos dice SI se muestra y QUÉ tiempo enseñar.
    */
    const [tiempoFinal, setTiempoFinal] = useState(null)

    useEffect(() => {
        const intervalo = setInterval(() => {
            setSegundos((anterior) => anterior + 1)
        }, 1000)
        return () => clearInterval(intervalo)
    }, [])

    useEffect(() => {
        if (descanso === null) return
        const temporizador = setTimeout(() => {
            setDescanso(descanso > 1 ? descanso - 1 : null)
        }, 1000)
        return () => clearTimeout(temporizador)
    }, [descanso])

    // Recuerda: el return temprano siempre DESPUÉS de todos los hooks
    if (!rutina) {
        return <p className="pt-10 text-center">Esta rutina no existe.</p>
    }

    /* ---------- DATOS DERIVADOS ---------- */
    const seriesHechas = ejercicios.flatMap((ejercicio) => ejercicio.series).filter((serie) => serie.hecha)
    const volumen = seriesHechas.reduce(
        (suma, serie) => suma + Number(serie.kg || 0) * Number(serie.reps || 0),
        0,
    )
    const ejercicioAbierto = ejercicios.find((ejercicio) => ejercicio.id === ejercicioAbiertoId)
    const ejerciciosCompletados = ejercicios.filter(
        (ejercicio) => ejercicio.series.length > 0 && ejercicio.series.every((serie) => serie.hecha),
    ).length

    /* ---------- ACCIONES ---------- */

    function actualizarEjercicio(ejercicioId, transformar) {
        setEjercicios((anteriores) =>
            anteriores.map((ejercicio) => (ejercicio.id === ejercicioId ? transformar(ejercicio) : ejercicio)),
        )
    }

    function cambiarSerie(ejercicioId, serieId, campo, valor) {
        actualizarEjercicio(ejercicioId, (ejercicio) => ({
            ...ejercicio,
            series: ejercicio.series.map((serie) =>
                serie.id === serieId ? { ...serie, [campo]: valor } : serie,
            ),
        }))
    }

    function alternarSerie(ejercicioId, serieId) {
        const ejercicio = ejercicios.find((e) => e.id === ejercicioId)
        const indice = ejercicio.series.findIndex((s) => s.id === serieId)
        const serie = ejercicio.series[indice]
        const marcando = !serie.hecha

        const kgFinal = serie.kg || serie.sugerencia.kg
        const repsFinal = serie.reps || serie.sugerencia.reps

        actualizarEjercicio(ejercicioId, (ej) => ({
            ...ej,
            series: ej.series.map((s, i) => {
                if (i === indice) {
                    return marcando
                        ? { ...s, hecha: true, kg: kgFinal, reps: repsFinal }
                        : { ...s, hecha: false }
                }
                if (marcando && i === indice + 1 && !s.hecha) {
                    return { ...s, sugerencia: { kg: kgFinal, reps: repsFinal } }
                }
                return s
            }),
        }))

        if (marcando) {
            setDescanso(ejercicio.descansoSeg)
        }
    }

    function agregarSerie(ejercicioId) {
        actualizarEjercicio(ejercicioId, (ejercicio) => {
            const ultima = ejercicio.series.at(-1)
            const sugerencia = ultima
                ? { kg: ultima.kg || ultima.sugerencia.kg, reps: ultima.reps || ultima.sugerencia.reps }
                : { kg: '', reps: '' }

            return { ...ejercicio, series: [...ejercicio.series, crearSerie(sugerencia)] }
        })
    }

    function borrarSerie(ejercicioId, serieId) {
        actualizarEjercicio(ejercicioId, (ejercicio) => ({
            ...ejercicio,
            series: ejercicio.series.filter((serie) => serie.id !== serieId),
        }))
    }

    function cambiarNotas(ejercicioId, texto) {
        actualizarEjercicio(ejercicioId, (ejercicio) => ({ ...ejercicio, notasUsuario: texto }))
    }

    function cambiarDescansoEjercicio(ejercicioId, cantidad) {
        actualizarEjercicio(ejercicioId, (ejercicio) => ({
            ...ejercicio,
            descansoSeg: Math.min(600, Math.max(0, ejercicio.descansoSeg + cantidad)),
        }))
    }

    function sumarDescanso(cantidad) {
        const nuevo = descanso + cantidad
        setDescanso(nuevo > 0 ? nuevo : null)
    }

    function terminar() {
        setDescanso(null)          // paramos el descanso para que no tape el resumen
        setTiempoFinal(segundos)   // guardamos la "foto" del tiempo
    }

    /* ---------- RENDER ---------- */
    return (
        <div className="mx-auto min-h-screen max-w-md pb-32">
            {/* ---------- CABECERA ---------- */}
            <header className="sticky top-0 z-10 bg-fondo/95 px-4 pt-3 backdrop-blur">
                <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                        <button
                            onClick={() => navigate(-1)}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-acento/30 text-acento"
                            aria-label="Volver"
                        >
                            ←
                        </button>
                        <h1 className="titulo truncate text-sm">{rutina.nombre}</h1>
                    </div>

                    <button
                        onClick={terminar}
                        className="titulo shrink-0 rounded-sm bg-primario px-4 py-2 text-xs tracking-[0.2em] text-fondo"
                    >
                        Terminar
                    </button>
                </div>

                <div className="mt-4 grid grid-cols-3 pb-3">
                    <Estadistica etiqueta="Duración" valor={formatearDuracion(segundos)} destacado />
                    <Estadistica etiqueta="Volumen" valor={`${volumen.toLocaleString('es-ES')} kg`} />
                    <Estadistica etiqueta="Series" valor={seriesHechas.length} />
                </div>

                {/* -mx-4 compensa el px-4 del header para que la greca ocupe todo el ancho */}
                <div className="greca -mx-4 text-acento/30" />
            </header>

            {/* ---------- LISTADO ---------- */}
            <section className="flex flex-col gap-3 px-4 pt-6">
                <h2 className="etiqueta mb-1">
                    Ejercicios · {ejerciciosCompletados}/{ejercicios.length} completados
                </h2>

                {ejercicios.map((ejercicio, indice) => (
                    <ItemEjercicio
                        key={ejercicio.id}
                        ejercicio={ejercicio}
                        numero={indice + 1}
                        onAbrir={() => setEjercicioAbiertoId(ejercicio.id)}
                    />
                ))}

                <button
                    disabled
                    className="titulo mt-2 w-full rounded-sm border border-dashed border-acento/20 py-5 text-xs tracking-[0.2em] text-zinc-600"
                >
                    + Agregar ejercicio (próximamente)
                </button>
            </section>

            {/* ---------- MODAL DEL EJERCICIO ---------- */}
            {ejercicioAbierto && (
                <ModalPantallaCompleta
                    titulo={ejercicioAbierto.nombre}
                    onCerrar={() => setEjercicioAbiertoId(null)}
                >
                    <DetalleEjercicio
                        ejercicio={ejercicioAbierto}
                        onCambiarSerie={(serieId, campo, valor) =>
                            cambiarSerie(ejercicioAbierto.id, serieId, campo, valor)}
                        onAlternarSerie={(serieId) => alternarSerie(ejercicioAbierto.id, serieId)}
                        onBorrarSerie={(serieId) => borrarSerie(ejercicioAbierto.id, serieId)}
                        onAgregarSerie={() => agregarSerie(ejercicioAbierto.id)}
                        onCambiarDescanso={(cantidad) => cambiarDescansoEjercicio(ejercicioAbierto.id, cantidad)}
                        onCambiarNotas={(texto) => cambiarNotas(ejercicioAbierto.id, texto)}
                    />
                </ModalPantallaCompleta>
            )}

            {/* ---------- VICTORIA ---------- */}
            {tiempoFinal !== null && (
                <ModalPantallaCompleta titulo="Fin del combate" onCerrar={() => setTiempoFinal(null)}>
                    <ResumenVictoria
                        rutina={rutina.nombre}
                        segundos={tiempoFinal}
                        volumen={volumen}
                        series={seriesHechas.length}
                        ejerciciosCompletados={ejerciciosCompletados}
                        totalEjercicios={ejercicios.length}
                        onSalir={() => navigate('/rutinas')}
                    />
                </ModalPantallaCompleta>
            )}

            {descanso !== null && (
                <TemporizadorDescanso
                    segundos={descanso}
                    onSumar={sumarDescanso}
                    onSaltar={() => setDescanso(null)}
                />
            )}
        </div>
    )
}

export default PantallaEntrenamiento