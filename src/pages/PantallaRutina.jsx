/*
    HOOKS: funciones de React que empiezan por "use".
    Solo se pueden llamar dentro de un componente y en su nivel superior
    (nunca dentro de un if, un bucle o una función interna).

    - useParams: lee los parámetros dinámicos de la URL (nuestro :id)
    - useNavigate: devuelve una función para navegar desde código
*/
import { useParams, useNavigate } from 'react-router'
import rutinas from '../data/rutinas.json'
import TarjetaEjercicio from '../components/TarjetaEjercicio.jsx'

function PantallaRutina() {
    // Si la URL es /rutinas/2 → id vale "2" (¡OJO! siempre llega como TEXTO)
    const { id } = useParams()
    const navigate = useNavigate()

    /*
        find() devuelve el primer elemento que cumpla la condición, o undefined.
        Number(id) convierte "2" en 2 para compararlo con el id numérico del JSON.
    */
    const rutina = rutinas.find((r) => r.id === Number(id))

    /*
        RETURN TEMPRANO: si alguien escribe /rutinas/99, no existe la rutina.
        Sin este if, rutina.ejercicios daría error y la app se rompería.
    */
    if (!rutina) {
        return (
            <div className="pt-10 text-center">
                <p className="mb-4">Esta rutina no existe.</p>
                <button onClick={() => navigate('/rutinas')} className="text-primario">
                    Volver a la lista
                </button>
            </div>
        )
    }

    const totalSeries = rutina.ejercicios.reduce((suma, ejercicio) => suma + ejercicio.series, 0)

    return (
        <div>
            <header className="mb-6">
                {/*
                    EVENTOS: onClick recibe una FUNCIÓN para ejecutarla al pulsar.
                    () => navigate(-1) es una función flecha; -1 = "atrás en el historial".
                    ¡OJO! onClick={navigate(-1)} (sin flecha) la ejecutaría
                    nada más pintar la pantalla, no al pulsar.
                */}
                <button onClick={() => navigate(-1)} className="mb-4 text-sm text-zinc-400">
                    ← Volver
                </button>

                <p className="text-xs font-semibold uppercase tracking-widest text-primario">
                    {rutina.nivel}
                </p>
                <h1 className="mt-1 text-3xl font-bold">{rutina.nombre}</h1>
                <p className="mt-2 text-sm text-zinc-400">{rutina.descripcion}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                    <span className="chip">⏱ {rutina.duracionMin} min</span>
                    <span className="chip">🏋️ {rutina.ejercicios.length} ejercicios</span>
                    <span className="chip">🔁 {totalSeries} series</span>
                </div>
            </header>

            <section className="flex flex-col gap-3">
                {rutina.ejercicios.map((ejercicio, indice) => (
                    <TarjetaEjercicio
                        key={ejercicio.id}
                        ejercicio={ejercicio}
                        numero={indice + 1}
                    />
                ))}
            </section>

                        {/* Navega a la pantalla de entrenamiento de ESTA rutina */}
            <button
                onClick={() => navigate(`/rutinas/${rutina.id}/entrenar`)}
                className="mt-6 w-full rounded-2xl bg-primario py-4 font-bold text-black active:scale-[0.98]"
            >
                Empezar rutina
            </button>
        </div>
    )
}

export default PantallaRutina