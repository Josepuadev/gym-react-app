const MAX_CARACTERES = 500

/*
    Contenido del modal de notas. Igual que DetalleEjercicio,
    no tiene estado propio: el texto vive en la pantalla padre.
    Así, si cierras el modal y lo vuelves a abrir, las notas siguen ahí.
*/
function EditorNotas({ notasRutina, texto, onCambiar }) {
    return (
        <div className="flex flex-col gap-4">
            {/* Las notas que vienen de la rutina (JSON), de solo lectura */}
            {notasRutina && (
                <div className="rounded-xl border-l-2 border-primario bg-white/5 p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-primario">
                        Indicación de la rutina
                    </p>
                    <p className="mt-1 text-sm text-zinc-300">{notasRutina}</p>
                </div>
            )}

            <div>
                {/* htmlFor (en vez de "for", otra palabra reservada de JS) enlaza la etiqueta con el campo */}
                <label htmlFor="notas-ejercicio" className="mb-2 block text-sm font-semibold text-zinc-400">
                    Tus anotaciones
                </label>

                {/*
                    TEXTAREA CONTROLADO: en HTML el texto va entre las etiquetas
                    <textarea>texto</textarea>, pero en React se usa la prop value,
                    igual que en un <input>.
                    autoFocus pone el cursor dentro al abrirse.
                    text-base (16px) evita que iPhone haga zoom al escribir.
                */}
                <textarea
                    id="notas-ejercicio"
                    value={texto}
                    onChange={(evento) => onCambiar(evento.target.value)}
                    maxLength={MAX_CARACTERES}
                    rows={8}
                    autoFocus
                    placeholder="Ej: el agarre abierto me molesta en el hombro, probar más cerrado..."
                    className="w-full resize-none rounded-xl bg-white/5 p-3 text-base outline-none placeholder:text-zinc-600 focus:ring-2 focus:ring-acento"
                />

                <div className="mt-1 flex justify-between text-xs text-zinc-500">
                    <span>Se guardan solas mientras escribes</span>
                    <span>{texto.length}/{MAX_CARACTERES}</span>
                </div>
            </div>
        </div>
    )
}

export default EditorNotas