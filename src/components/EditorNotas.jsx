const MAX_CARACTERES = 500

function EditorNotas({ notasRutina, texto, onCambiar }) {
    return (
        <div className="flex flex-col gap-5">
            {notasRutina && (
                <div className="border-l-2 border-acento/60 pl-3">
                    <p className="etiqueta">Indicación de la rutina</p>
                    <p className="mt-1 text-sm italic text-zinc-300">{notasRutina}</p>
                </div>
            )}

            <div>
                <label htmlFor="notas-ejercicio" className="etiqueta mb-2 block">
                    Tus anotaciones
                </label>

                <textarea
                    id="notas-ejercicio"
                    value={texto}
                    onChange={(evento) => onCambiar(evento.target.value)}
                    maxLength={MAX_CARACTERES}
                    rows={8}
                    autoFocus
                    placeholder="Ej: el agarre abierto me molesta en el hombro, probar más cerrado..."
                    className="w-full resize-none rounded-sm border border-acento/20 bg-tarjeta p-3 text-base leading-relaxed outline-none placeholder:text-zinc-600 focus:border-primario"
                />

                <div className="mt-1 flex justify-between text-xs text-zinc-500">
                    <span>Se guardan solas mientras escribes</span>
                    <span className="font-numeros text-sm">{texto.length}/{MAX_CARACTERES}</span>
                </div>
            </div>
        </div>
    )
}

export default EditorNotas