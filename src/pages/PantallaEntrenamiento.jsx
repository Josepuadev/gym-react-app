import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router'
import rutinas from '../data/rutinas.json'
import ItemEjercicio from '../components/ItemEjercicio.jsx'
import DetalleEjercicio from '../components/DetalleEjercicio.jsx'
import ModalPantallaCompleta from '../components/ModalPantallaCompleta.jsx'
import TemporizadorDescanso from '../components/TemporizadorDescanso.jsx'
import { formatearDuracion } from '../utils/tiempo.js'

/* ====================================================================
    FUNCIONES DE AYUDA
==================================================================== */

let contadorId = 0
function nuevoId() {
    contadorId += 1
    return contadorId
}

/*
    Cada serie guarda:
    - kg / reps: lo que el usuario escribe (texto, empieza vacío)
    - sugerencia: valores en gris que se aceptan al marcar el check sin escribir
    - anterior: lo que hiciste la última vez (null hasta tener persistencia)
*/
function crearSerie(sugerencia) {
    return { id: nuevoId(), kg: '', reps: '', hecha: false, anterior: null, sugerencia }
}

function prepararEjercicios(rutina) {
    if (!rutina) return []

    return rutina.ejercicios.map((ejercicio) => {
        // La primera sugerencia sale del objetivo de la rutina.
        // parseInt('Al fallo') da NaN, que es "falsy", y entonces || usa ''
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
            notasUsuario: '',   // lo que escribe el usuario en esta sesión
            series: Array.from({ length: ejercicio.series }, () => crearSerie(sugerenciaInicial)),
        }
    })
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

    /*
        Guardamos el ID del ejercicio abierto, NO una copia del ejercicio.
        Así el modal siempre lee la versión actual del array "ejercicios"
        y se actualiza al marcar series. null = modal cerrado.
    */
    const [ejercicioAbiertoId, setEjercicioAbiertoId] = useState(null)

    // Cronómetro general (igual que antes)
    useEffect(() => {
        const intervalo = setInterval(() => {
            setSegundos((anterior) => anterior + 1)
        }, 1000)
        return () => clearInterval(intervalo)
    }, [])

    // Cuenta atrás del descanso (igual que antes)
    useEffect(() => {
        if (descanso === null) return
        const temporizador = setTimeout(() => {
            setDescanso(descanso > 1 ? descanso - 1 : null)
        }, 1000)
        return () => clearTimeout(temporizador)
    }, [descanso])

    if (!rutina) {
        return <p className="pt-10 text-center">Esta rutina no existe.</p>
    }

    /* ---------- DATOS DERIVADOS ---------- */
    const seriesHechas = ejercicios.flatMap((ejercicio) => ejercicio.series).filter((serie) => serie.hecha)
    const volumen = seriesHechas.reduce(
        (suma, serie) => suma + Number(serie.kg || 0) * Number(serie.reps || 0),
        0,
    )
    // find devuelve undefined si el id es null: perfecto para saber si mostrar el modal
    const ejercicioAbierto = ejercicios.find((ejercicio) => ejercicio.id === ejercicioAbiertoId)

    /* ---------- ACCIONES ---------- */

    // Cambia un ejercicio concreto aplicándole la función "transformar"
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
        // findIndex: como find, pero devuelve la POSICIÓN (o -1 si no existe)
        const indice = ejercicio.series.findIndex((s) => s.id === serieId)
        const serie = ejercicio.series[indice]
        const marcando = !serie.hecha

        // Lo escrito tiene prioridad; si está vacío, aceptamos la sugerencia
        const kgFinal = serie.kg || serie.sugerencia.kg
        const repsFinal = serie.reps || serie.sugerencia.reps

        actualizarEjercicio(ejercicioId, (ej) => ({
            ...ej,
            series: ej.series.map((s, i) => {
                // La serie que hemos pulsado
                if (i === indice) {
                    return marcando
                        ? { ...s, hecha: true, kg: kgFinal, reps: repsFinal }
                        : { ...s, hecha: false }
                }
                // La SIGUIENTE serie: recibe estos valores como nueva sugerencia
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
            // .at(-1) = último elemento del array (undefined si está vacío)
            const ultima = ejercicio.series.at(-1)
            const sugerencia = ultima
                ? { kg: ultima.kg || ultima.sugerencia.kg, reps: ultima.reps || ultima.sugerencia.reps }
                : { kg: '', reps: '' }

            return { ...ejercicio, series: [...ejercicio.series, crearSerie(sugerencia)] }
        })
    }

    function borrarSerie(ejercicioId, serieId) {
        // filter crea un array NUEVO sin la serie borrada. Los números se recolocan solos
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
            // Math.max / Math.min lo limitan entre 0 s y 10 min
            descansoSeg: Math.min(600, Math.max(0, ejercicio.descansoSeg + cantidad)),
        }))
    }

    function sumarDescanso(cantidad) {
        const nuevo = descanso + cantidad
        setDescanso(nuevo > 0 ? nuevo : null)
    }

    /* ---------- RENDER ---------- */
    return (
        <div className="mx-auto min-h-screen max-w-md pb-32">
            <header className="sticky top-0 z-10 border-b border-white/10 bg-fondo/95 px-4 py-3 backdrop-blur">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <button onClick={() => navigate(-1)} className="text-xl text-zinc-300" aria-label="Volver">
                            ⌄
                        </button>
                        <h1 className="font-semibold">{rutina.nombre}</h1>
                    </div>
                    <button
                        onClick={() => navigate('/rutinas')}
                        className="rounded-full bg-acento px-5 py-1.5 font-semibold text-white"
                    >
                        Terminar
                    </button>
                </div>

                <div className="mt-3 grid grid-cols-3 text-sm">
                    <div>
                        <p className="text-xs text-zinc-500">Duración</p>
                        <p className="font-medium text-acento">{formatearDuracion(segundos)}</p>
                    </div>
                    <div>
                        <p className="text-xs text-zinc-500">Volumen</p>
                        <p className="font-medium">{volumen.toLocaleString('es-ES')} kg</p>
                    </div>
                    <div>
                        <p className="text-xs text-zinc-500">Series</p>
                        <p className="font-medium">{seriesHechas.length}</p>
                    </div>
                </div>
            </header>

            {/* ---------- LISTADO DE EJERCICIOS ---------- */}
            <section className="flex flex-col gap-3 px-4 pt-4">
                {ejercicios.map((ejercicio) => (
                    <ItemEjercicio
                        key={ejercicio.id}
                        ejercicio={ejercicio}
                        onAbrir={() => setEjercicioAbiertoId(ejercicio.id)}
                    />
                ))}

                {/* Lo conectaremos cuando tengamos un catálogo de ejercicios */}
                <button
                    disabled
                    className="mt-2 w-full rounded-2xl border-2 border-dashed border-white/15 py-5 font-semibold text-zinc-500"
                >
                    + Agregar ejercicio (próximamente)
                </button>
            </section>

            {/* ---------- MODAL DE DETALLE ---------- */}
            {ejercicioAbierto && (
                <ModalPantallaCompleta
                    titulo={ejercicioAbierto.nombre}
                    onCerrar={() => setEjercicioAbiertoId(null)}
                >
                    {/* Todo esto llega al modal como "children" */}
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