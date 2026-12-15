/*
    Un componente pequeño y "privado" de este archivo (no lleva export).
    Lo usamos 4 veces dentro de la tarjeta para no repetir el mismo JSX.
    Recibe sus props desestructuradas: { etiqueta, valor }
*/
function Dato({ etiqueta, valor }) {
    return (
        <div className="rounded-xl bg-white/5 px-2 py-2">
            <p className="text-base font-bold">{valor}</p>
            <p className="text-[11px] uppercase tracking-wide text-zinc-400">{etiqueta}</p>
        </div>
    )
}

/*
    COMPONENTE = función cuyo nombre empieza por MAYÚSCULA y que devuelve JSX.
    React le pasa un único objeto con todas las props: { ejercicio, numero }.
    Con las llaves { } "desestructuramos": sacamos esas propiedades en variables.
*/
function TarjetaEjercicio({ ejercicio, numero }) {
    // Desestructuración otra vez: sacamos los campos del objeto ejercicio
    const { nombre, grupoMuscular, series, repeticiones, pesoKg, descansoSeg, notas } = ejercicio

    // Lógica normal de JavaScript ANTES del return.
    // Operador ternario: condición ? siEsVerdad : siEsFalso
    const textoPeso = pesoKg === null ? 'Corporal' : `${pesoKg} kg`

    /*
        El return devuelve JSX. Reglas básicas:
        - "className" en vez de "class" (class es palabra reservada en JS).
        - Las llaves { } dentro del JSX meten JavaScript: variables, cálculos...
        - Tiene que devolver UN solo elemento raíz (aquí, <article>).
    */
    return (
        <article className="rounded-2xl bg-tarjeta p-4">
            {/* Así se escribe un comentario DENTRO del JSX */}
            <div className="flex items-start gap-3">
                {/* Círculo con el número del ejercicio. bg-primario/15 = color del tema al 15% */}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primario/15 text-sm font-bold text-primario">
                    {numero} 
                </span>

                <div className="flex-1">
                    <h2 className="font-semibold leading-tight">{nombre}</h2>
                    <p className="text-xs text-zinc-400">{grupoMuscular}</p>
                </div>
            </div>

            {/* Rejilla de 4 columnas con los datos. Reutilizamos <Dato /> pasándole props */}
            <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                <Dato etiqueta="Series" valor={series} />
                <Dato etiqueta="Reps" valor={repeticiones} />
                <Dato etiqueta="Peso" valor={textoPeso} />
                <Dato etiqueta="Descanso" valor={`${descansoSeg}s`} />
            </div>

            {/*
                RENDERIZADO CONDICIONAL con &&:
                si "notas" tiene texto, se pinta el <p>; si es "" (vacío) no se pinta nada.
            */}
            {notas && (
                <p className="mt-3 rounded-lg border-l-2 border-primario bg-white/5 px-3 py-2 text-xs text-zinc-300">
                    💡 {notas}
                </p>
            )}
        </article>
    )
}

// "export default" permite importar este componente desde otros archivos
export default TarjetaEjercicio