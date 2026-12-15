import rutinas from '../data/rutinas.json'
import TarjetaRutina from '../components/TarjetaRutina.jsx'

function PantallaRutinas() {
    return (
        <div>
            <header className="mb-6">
                <h1 className="text-3xl font-bold">Entrenamientos</h1>
                <p className="mt-2 text-sm text-zinc-400">Elige la rutina que quieres hacer hoy.</p>
            </header>

            {/* El mismo patrón .map() + key que ya usamos con los ejercicios */}
            <section className="flex flex-col gap-3">
                {rutinas.map((rutina) => (
                    <TarjetaRutina key={rutina.id} rutina={rutina} />
                ))}
            </section>
        </div>
    )
}

export default PantallaRutinas