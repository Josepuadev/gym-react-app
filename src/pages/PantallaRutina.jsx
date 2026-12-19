import { useParams, useNavigate } from 'react-router'
import rutinas from '../data/rutinas.json'
import TarjetaEjercicio from '../components/TarjetaEjercicio.jsx'

function PantallaRutina() {
    const { id } = useParams()
    const navigate = useNavigate()
    const rutina = rutinas.find((r) => r.id === Number(id))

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
            <header className="mb-8">
                <button
                    onClick={() => navigate(-1)}
                    className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500"
                >
                    ← Volver
                </button>

                <p className="etiqueta">{rutina.nivel}</p>
                <h1 className="titulo mt-2 text-3xl leading-tight">{rutina.nombre}</h1>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{rutina.descripcion}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                    <span className="chip">{rutina.duracionMin} min</span>
                    <span className="chip">{rutina.ejercicios.length} ejercicios</span>
                    <span className="chip">{totalSeries} series</span>
                </div>
            </header>

            {/* La greca separa la cabecera de la lista, como la franja de un ánfora */}
            <div className="greca mb-6 text-acento/25" />

            <section className="flex flex-col gap-3">
                {rutina.ejercicios.map((ejercicio, indice) => (
                    <TarjetaEjercicio key={ejercicio.id} ejercicio={ejercicio} numero={indice + 1} />
                ))}
            </section>

            {/* Lenguaje épico solo en el momento clave: empezar */}
            <button
                onClick={() => navigate(`/rutinas/${rutina.id}/entrenar`)}
                className="titulo mt-8 w-full rounded-sm bg-primario py-4 text-base tracking-[0.25em] text-fondo active:scale-[0.99]"
            >
                Al combate
            </button>
        </div>
    )
}

export default PantallaRutina