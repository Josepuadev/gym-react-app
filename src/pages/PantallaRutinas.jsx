import rutinas from '../data/rutinas.json'
import TarjetaRutina from '../components/TarjetaRutina.jsx'

function PantallaRutinas() {
    return (
        <div>
            <header className="mb-8">
                <p className="etiqueta">Agogé</p>
                <h1 className="titulo mt-2 text-3xl">Entrenamientos</h1>
                <p className="mt-3 text-sm text-zinc-400">Elige el combate de hoy.</p>
            </header>

            <section className="flex flex-col gap-3">
                {rutinas.map((rutina) => (
                    <TarjetaRutina key={rutina.id} rutina={rutina} />
                ))}
            </section>
        </div>
    )
}

export default PantallaRutinas