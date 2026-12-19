import { Link } from 'react-router'
import rutinas from '../data/rutinas.json'
import TarjetaRutina from '../components/TarjetaRutina.jsx'
import { EscudoLambda } from '../components/Iconos.jsx'

function PantallaInicio() {
    const nombreUsuario = 'Atleta'
    const rutinaDestacada = rutinas[0]

    return (
        <div className="flex flex-col gap-10">
            {/* ---------- MARCA ---------- */}
            <div className="flex items-center gap-3">
                <EscudoLambda className="h-9 w-9 text-primario" />
                <span className="titulo text-sm tracking-[0.35em] text-acento">Agogé</span>
            </div>

            {/* ---------- BIENVENIDA ---------- */}
            <header>
                {/* Χαῖρε ("jáire"): el saludo griego clásico, algo así como "salud" o "alégrate" */}
                <p className="etiqueta">Χαῖρε</p>
                <h1 className="titulo mt-2 text-4xl">{nombreUsuario}</h1>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    Tienes <span className="font-numeros text-base text-hueso">{rutinas.length}</span> rutinas preparadas.
                </p>
            </header>

            {/* ---------- RUTINA DESTACADA ---------- */}
            <section>
                <h2 className="etiqueta mb-3">Recomendada para hoy</h2>
                <TarjetaRutina rutina={rutinaDestacada} destacada />
            </section>

            <Link
                to="/rutinas"
                className="titulo block rounded-sm border border-acento/30 py-3 text-center text-sm text-acento"
            >
                Ver todas las rutinas
            </Link>

            {/* ---------- CITA: un único toque épico, enmarcado entre grecas ---------- */}
            <figure className="text-center">
                <div className="greca text-acento/30" />
                <blockquote className="titulo py-5 text-lg text-arcilla">«Con él o sobre él»</blockquote>
                <figcaption className="text-xs text-zinc-500">
                    {/* lang="grc" = griego antiguo: ayuda al navegador y a los lectores de pantalla */}
                    <span lang="grc">ἢ τὰν ἢ ἐπὶ τᾶς</span> · Madres espartanas, según Plutarco
                </figcaption>
                <div className="greca mt-5 text-acento/30" />
            </figure>
        </div>
    )
}

export default PantallaInicio