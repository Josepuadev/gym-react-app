// Importamos el componente hijo. La ruta es relativa a ESTE archivo
import TarjetaEjercicio from '../components/TarjetaEjercicio.jsx'

/*
    Esta pantalla recibe UNA rutina por props y la muestra entera.
    No sabe de dónde viene la rutina (JSON, API...), solo la pinta.
    Así, cuando conectemos un backend real, este componente no cambiará.
*/
function PantallaRutina({ rutina }) {
    /*
        Datos DERIVADOS: se calculan a partir de las props en cada render.
        reduce() recorre el array acumulando un valor: aquí suma las series
        de todos los ejercicios, empezando desde 0.
    */
    const totalSeries = rutina.ejercicios.reduce((suma, ejercicio) => suma + ejercicio.series, 0)

    return (
        /*
            Diseño "mobile first":
            max-w-md + mx-auto → en móvil ocupa todo el ancho; en un PC se queda
            centrado con ancho de móvil. pb-28 deja hueco para el botón fijo de abajo.
        */
        <main className="mx-auto min-h-screen max-w-md px-4 pb-28 pt-6">
            {/* ---------- CABECERA ---------- */}
            <header className="mb-6">
                {/* De momento no hace nada. Lo conectaremos al hacer la navegación */}
                <button className="mb-4 text-sm text-zinc-400">← Volver</button>

                <p className="text-xs font-semibold uppercase tracking-widest text-primario">
                    {rutina.nivel}
                </p>
                <h1 className="mt-1 text-3xl font-bold">{rutina.nombre}</h1>
                <p className="mt-2 text-sm text-zinc-400">{rutina.descripcion}</p>

                {/* Píldoras con la clase CSS propia .chip, definida en index.css */}
                <div className="mt-4 flex flex-wrap gap-2">
                    <span className="chip">⏱ {rutina.duracionMin} min</span>
                    <span className="chip">🏋️ {rutina.ejercicios.length} ejercicios</span>
                    <span className="chip">🔁 {totalSeries} series</span>
                </div>
            </header>

            {/* ---------- LISTA DE EJERCICIOS ---------- */}
            <section className="flex flex-col gap-3">
                {/*
                    LISTAS EN REACT: usamos .map() para convertir cada objeto
                    del array en un componente <TarjetaEjercicio />.

                    "key" es OBLIGATORIA en listas: un identificador único y estable
                    que React usa para saber qué elemento es cuál cuando la lista cambia.
                    Usa siempre el id de tus datos, no el índice.
                */}
                {rutina.ejercicios.map((ejercicio, indice) => (
                    <TarjetaEjercicio
                        key={ejercicio.id}
                        ejercicio={ejercicio}
                        numero={indice + 1}
                    />
                ))}
            </section>

            {/* ---------- BOTÓN FIJO INFERIOR (típico de apps móviles) ---------- */}
            {/* fixed + inset-x-0 + bottom-0 → pegado abajo y a todo el ancho */}
            <div className="fixed inset-x-0 bottom-0 bg-linear-to-t from-fondo via-fondo to-transparent px-4 pb-6 pt-8">
                <button className="mx-auto block w-full max-w-md rounded-2xl bg-primario py-4 font-bold text-black active:scale-[0.98]">
                    Empezar rutina
                </button>
            </div>
        </main>
    )
}

export default PantallaRutina