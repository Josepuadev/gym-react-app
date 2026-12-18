import { formatearReloj } from '../utils/tiempo.js'

/*
    Solo pinta la cuenta atrás. El tiempo y la lógica de restar
    segundos viven en la pantalla padre.
*/
function TemporizadorDescanso({ segundos, onSumar, onSaltar }) {
    return (
        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-tarjeta px-4 pb-6 pt-4">
            <div className="mx-auto flex max-w-md items-center justify-between gap-2">
                <button onClick={() => onSumar(-15)} className="rounded-xl bg-white/5 px-4 py-2 font-semibold">
                    −15
                </button>

                <div className="text-center">
                    <p className="text-xs uppercase tracking-wide text-zinc-400">Descanso</p>
                    {/* tabular-nums: todos los números ocupan lo mismo y el reloj no "baila" */}
                    <p className="text-3xl font-bold tabular-nums">{formatearReloj(segundos)}</p>
                </div>

                <button onClick={() => onSumar(15)} className="rounded-xl bg-white/5 px-4 py-2 font-semibold">
                    +15
                </button>

                <button onClick={onSaltar} className="rounded-xl bg-acento px-4 py-2 font-semibold text-white">
                    Saltar
                </button>
            </div>
        </div>
    )
}

export default TemporizadorDescanso