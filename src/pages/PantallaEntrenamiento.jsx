// useState y useEffect vienen de "react" (no de react-router)
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router'
import rutinas from '../data/rutinas.json'
import EjercicioEntrenamiento from '../components/EjercicioEntrenamiento.jsx'
import TemporizadorDescanso from '../components/TemporizadorDescanso.jsx'
import { formatearDuracion } from '../utils/tiempo.js'

/* ====================================================================
    FUNCIONES DE AYUDA (fuera del componente, porque no usan hooks
    ni dependen de nada de dentro)
==================================================================== */

/*
    Cada serie necesita un id único para su "key".
    Al crearlas y borrarlas, el índice no sirve, así que usamos un contador.
    Esta variable está FUERA del componente: no es estado, y no hace falta
    que React se entere cuando cambia.
*/
let contadorId = 0
function nuevoId() {
    contadorId += 1
    return contadorId
}

function crearSerieVacia() {
    // Guardamos kg y reps como TEXTO: es lo que devuelven los <input>
    return { id: nuevoId(), kg: '', reps: '', hecha: false }
}

/*
    Convierte la rutina del JSON (plantilla) en los datos del entrenamiento
    (lo que el usuario va rellenando). Así nunca modificamos el JSON original.
*/
function prepararEjercicios(rutina) {
    if (!rutina) return []

    return rutina.ejercicios.map((ejercicio) => ({
        id: ejercicio.id,
        nombre: ejercicio.nombre,
        grupoMuscular: ejercicio.grupoMuscular,
        descansoSeg: ejercicio.descansoSeg,
        notas: ejercicio.notas,
        objetivo: { kg: ejercicio.pesoKg, reps: ejercicio.repeticiones },
        // Array.from({ length: 4 }, fn) crea un array de 4 elementos llamando a fn para cada uno
        series: Array.from({ length: ejercicio.series }, crearSerieVacia),
    }))
}

/* ====================================================================
    COMPONENTE
==================================================================== */

function PantallaEntrenamiento() {
    const { id } = useParams()
    const navigate = useNavigate()
    const rutina = rutinas.find((r) => r.id === Number(id))

    /*
        ---------- ESTADO ----------
        Pasar una FUNCIÓN a useState (() => ...) hace que solo se ejecute
        la primera vez, no en cada render. Es útil cuando el valor inicial
        cuesta calcular.
    */
    const [ejercicios, setEjercicios] = useState(() => prepararEjercicios(rutina))
    const [segundos, setSegundos] = useState(0)        // cronómetro del entrenamiento
    const [descanso, setDescanso] = useState(null)     // null = sin descanso activo

    /*
        ---------- EFECTO 1: cronómetro ----------
        useEffect(funcion, dependencias)
        - El array vacío [] significa "ejecútalo solo al aparecer la pantalla".
        - La función que DEVOLVEMOS es la LIMPIEZA: React la llama al salir
          de la pantalla. Sin ella, el intervalo seguiría corriendo para siempre.
    */
    useEffect(() => {
        const intervalo = setInterval(() => {
            /*
                ACTUALIZACIÓN FUNCIONAL: le pasamos una función que recibe
                el valor ANTERIOR. Hace falta porque este código se creó una
                sola vez y la variable "segundos" de aquí dentro se quedó congelada en 0.
            */
            setSegundos((anterior) => anterior + 1)
        }, 1000)

        return () => clearInterval(intervalo)
    }, [])

    /*
        ---------- EFECTO 2: cuenta atrás del descanso ----------
        [descanso] → se ejecuta de nuevo CADA VEZ que cambia "descanso".
        Cada segundo: espera 1s → resta 1 → cambia "descanso" → el efecto vuelve a
        ejecutarse → espera 1s... Al llegar al final lo ponemos a null y se para.
    */
    useEffect(() => {
        if (descanso === null) return

        const temporizador = setTimeout(() => {
            setDescanso(descanso > 1 ? descanso - 1 : null)
        }, 1000)

        return () => clearTimeout(temporizador)
    }, [descanso])

    /*
        IMPORTANTE: este return temprano va DESPUÉS de todos los hooks.
        Los hooks deben llamarse siempre, en el mismo orden y en cada render.
        Si lo pusiéramos antes, a veces se saltarían y React daría error.
    */
    if (!rutina) {
        return <p className="pt-10 text-center">Esta rutina no existe.</p>
    }

    /*
        ---------- DATOS DERIVADOS ----------
        No los guardamos en estado: se recalculan solos en cada render.
        flatMap junta las series de todos los ejercicios en un único array.
    */
    const seriesHechas = ejercicios.flatMap((ejercicio) => ejercicio.series).filter((serie) => serie.hecha)
    const volumen = seriesHechas.reduce(
        (suma, serie) => suma + Number(serie.kg || 0) * Number(serie.reps || 0),
        0,
    )

    /*
        ---------- ACCIONES (modifican el estado) ----------
        Función base: cambia SOLO las series de un ejercicio y deja igual el resto.
        "transformar" es una función que recibe las series viejas y devuelve las nuevas.
    */
    function actualizarSeries(ejercicioId, transformar) {
        setEjercicios((anteriores) =>
            anteriores.map((ejercicio) =>
                ejercicio.id === ejercicioId
                    // SPREAD { ...ejercicio }: copia el objeto y sobrescribe "series"
                    ? { ...ejercicio, series: transformar(ejercicio.series) }
                    : ejercicio,
            ),
        )
    }

    function cambiarSerie(ejercicioId, serieId, campo, valor) {
        actualizarSeries(ejercicioId, (series) =>
            // [campo] entre corchetes = usa el VALOR de la variable como nombre ("kg" o "reps")
            series.map((serie) => (serie.id === serieId ? { ...serie, [campo]: valor } : serie)),
        )
    }

    function alternarSerie(ejercicio, serieId) {
        const serie = ejercicio.series.find((s) => s.id === serieId)
        const marcando = !serie.hecha

        actualizarSeries(ejercicio.id, (series) =>
            series.map((s) => {
                if (s.id !== serieId) return s
                if (!marcando) return { ...s, hecha: false }

                // Como en Hevy: si la casilla está vacía, rellenamos con el objetivo
                return {
                    ...s,
                    hecha: true,
                    kg: s.kg === '' ? String(ejercicio.objetivo.kg ?? '') : s.kg,
                    reps: s.reps === '' ? String(parseInt(ejercicio.objetivo.reps) || '') : s.reps,
                }
            }),
        )

        // Al completar una serie arranca el descanso de ese ejercicio
        if (marcando) {
            setDescanso(ejercicio.descansoSeg)
        }
    }

    function borrarSerie(ejercicioId, serieId) {
        // filter devuelve un array NUEVO sin la serie borrada
        actualizarSeries(ejercicioId, (series) => series.filter((serie) => serie.id !== serieId))
    }

    function agregarSerie(ejercicioId) {
        actualizarSeries(ejercicioId, (series) => {
            /*
                La nueva serie copia los kg y reps de la última, como hace Hevy.
                ?. es "encadenamiento opcional": si no hay última serie (undefined),
                no da error y devuelve undefined. Entonces ?? usa ''.
            */
            const ultima = series[series.length - 1]
            const nueva = { ...crearSerieVacia(), kg: ultima?.kg ?? '', reps: ultima?.reps ?? '' }

            // [...series, nueva] = array NUEVO con las series de antes más la nueva al final
            return [...series, nueva]
        })
    }

    function sumarDescanso(cantidad) {
        const nuevo = descanso + cantidad
        setDescanso(nuevo > 0 ? nuevo : null)
    }

    function terminar() {
        // Más adelante guardaremos el entrenamiento. De momento, volvemos a la lista.
        navigate('/rutinas')
    }

    /*
        ---------- RENDER ----------
    */
    return (
        <div className="mx-auto min-h-screen max-w-md pb-32">
            {/* sticky top-0: la cabecera se queda arriba al hacer scroll */}
            <header className="sticky top-0 z-10 border-b border-white/10 bg-fondo/95 px-4 py-3 backdrop-blur">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <button onClick={() => navigate(-1)} className="text-xl text-zinc-300" aria-label="Volver">
                            ⌄
                        </button>
                        <h1 className="font-semibold">Registrar entrenamiento</h1>
                    </div>

                    <button onClick={terminar} className="rounded-full bg-acento px-5 py-1.5 font-semibold text-white">
                        Terminar
                    </button>
                </div>

                {/* Estadísticas: se actualizan solas porque son datos derivados del estado */}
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

            <section className="px-4">
                {ejercicios.map((ejercicio) => (
                    <EjercicioEntrenamiento
                        key={ejercicio.id}
                        ejercicio={ejercicio}
                        // Igual que antes: añadimos QUÉ ejercicio es antes de llamar a la acción
                        onCambiarSerie={(serieId, campo, valor) => cambiarSerie(ejercicio.id, serieId, campo, valor)}
                        onAlternarSerie={(serieId) => alternarSerie(ejercicio, serieId)}
                        onBorrarSerie={(serieId) => borrarSerie(ejercicio.id, serieId)}
                        onAgregarSerie={() => agregarSerie(ejercicio.id)}
                    />
                ))}
            </section>

            {/* Renderizado condicional: la barra solo existe mientras hay descanso */}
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