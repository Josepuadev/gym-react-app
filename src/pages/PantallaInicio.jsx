import { Link } from 'react-router'
import rutinas from '../data/rutinas.json'
import TarjetaRutina from '../components/TarjetaRutina.jsx'

function PantallaInicio() {
    // Datos de prueba: más adelante vendrá del login
    const nombreUsuario = 'Atleta'

    // Usamos la primera rutina como "recomendada" del día (de momento, fija)
    const rutinaDestacada = rutinas[0]

    return (
        <div className="flex flex-col gap-8">
            {/* ---------- BIENVENIDA ---------- */}
            <header>
                <p className="text-sm text-zinc-400">Bienvenido de nuevo 👋</p>
                <h1 className="mt-1 text-3xl font-bold">Hola, {nombreUsuario}</h1>
                <p className="mt-2 text-sm text-zinc-400">
                    Tienes {rutinas.length} rutinas disponibles. ¿Entrenamos hoy?
                </p>
            </header>

            {/* ---------- RUTINA DESTACADA ---------- */}
            <section>
                <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-400">
                    Recomendada para hoy
                </h2>
                {/* Reutilizamos el MISMO componente que en la lista de rutinas */}
                <TarjetaRutina rutina={rutinaDestacada} />
            </section>

            {/* Un Link con aspecto de botón */}
            <Link
                to="/rutinas"
                className="block rounded-2xl border border-primario py-3 text-center font-semibold text-primario"
            >
                Ver todas las rutinas
            </Link>
        </div>
    )
}

export default PantallaInicio