import { formatearReloj } from '../utils/tiempo.js'

function TemporizadorDescanso({ segundos, onSumar, onSaltar }) {
    return (
        <div className="fixed inset-x-0 bottom-0 z-50 bg-tarjeta pb-[env(safe-area-inset-bottom)]">
            {/* Misma greca que la barra de navegación: el temporizador "ocupa su sitio" */}
            <div className="greca text-acento/40" />

            <div className="mx-auto flex max-w-md items-center justify-between gap-2 px-4 pb-6 pt-4">
                <button
                    onClick={() => onSumar(-15)}
                    className="h-11 w-14 rounded-sm border border-acento/30 font-numeros text-lg text-acento"
                >
                    −15
                </button>

                <div className="text-center">
                    <p className="etiqueta">Descanso</p>
                    <p className="font-numeros text-4xl font-semibold tabular-nums">{formatearReloj(segundos)}</p>
                </div>

                <button
                    onClick={() => onSumar(15)}
                    className="h-11 w-14 rounded-sm border border-acento/30 font-numeros text-lg text-acento"
                >
                    +15
                </button>

                <button
                    onClick={onSaltar}
                    className="titulo h-11 rounded-sm bg-primario px-4 text-xs tracking-[0.2em] text-fondo"
                >
                    Saltar
                </button>
            </div>
        </div>
    )
}

export default TemporizadorDescanso