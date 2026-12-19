/*
    ICONOS COMO COMPONENTES: un <svg> dentro de una función de React.

    - stroke="currentColor" / fill="currentColor": el icono usa el color del
      texto, así que se colorea con clases normales (text-primario...).
    - En JSX, los atributos de SVG con guion pasan a camelCase:
      stroke-width → strokeWidth, stroke-linejoin → strokeLinejoin.
    - aria-hidden="true": son decorativos, así que los lectores de pantalla los ignoran.

    PROPS con VALOR POR DEFECTO y REST:
    ({ className = '', ...props })
    - className = '' → si no te pasan className, vale ''
    - ...props → recoge TODAS las demás props en un objeto,
      y luego {...props} las "esparce" sobre el <svg>
*/

// Escudo redondo (hoplon) con la Λ de Lacedemonia: el logo de la app
export function EscudoLambda({ className = '', ...props }) {
    return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" className={className} aria-hidden="true" {...props}>
            <circle cx="24" cy="24" r="21" strokeWidth="2" />
            <circle cx="24" cy="24" r="17" strokeWidth="1" opacity="0.5" />
            <path d="M15 34 L24 13 L33 34" strokeWidth="3" strokeLinejoin="miter" />
        </svg>
    )
}

// Templo griego: icono de "Ágora" (inicio)
export function IconoTemplo({ className = '', ...props }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
            {...props}
        >
            <path d="M3 9 L12 4 L21 9 Z" />                         {/* frontón */}
            <path d="M4 11 H20" />                                  {/* dintel */}
            <path d="M6 11 V18 M10 11 V18 M14 11 V18 M18 11 V18" /> {/* columnas */}
            <path d="M3 20 H21" />                                  {/* base */}
        </svg>
    )
}

/*
    CORONA DE LAUREL generada con código.
    En vez de dibujar las hojas a mano, las colocamos con matemáticas
    sobre un arco y usamos .map() para crear cada <ellipse>.
*/
const ANGULOS_HOJAS = [20, 45, 70, 95, 120, 145]
const RADIO = 18

// Componente interno: una sola rama (la izquierda)
function Rama() {
    return (
        <g>
            {/* El tallo: un arco que sube desde abajo por la izquierda */}
            <path d="M24 42 A18 18 0 0 1 15 8.4" fill="none" stroke="currentColor" strokeWidth="1.5" />

            {ANGULOS_HOJAS.map((angulo) => {
                const rad = (angulo * Math.PI) / 180   // grados → radianes
                // Punto del arco donde nace la hoja
                const x = 24 - RADIO * Math.sin(rad)
                const y = 24 + RADIO * Math.cos(rad)
                // Dirección de la hoja: a lo largo del tallo, inclinada hacia fuera
                const giro = angulo + 150
                const giroRad = (giro * Math.PI) / 180
                const cx = x + 4 * Math.cos(giroRad)
                const cy = y + 4 * Math.sin(giroRad)

                return (
                    <ellipse
                        key={angulo}
                        cx={cx}
                        cy={cy}
                        rx="4.5"
                        ry="1.8"
                        fill="currentColor"
                        transform={`rotate(${giro} ${cx} ${cy})`}
                    />
                )
            })}
        </g>
    )
}

// La corona completa: una rama y la misma rama reflejada
export function Laurel({ className = '', ...props }) {
    return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true" {...props}>
            <Rama />
            {/* matrix(-1 0 0 1 48 0) = espejo horizontal */}
            <g transform="matrix(-1 0 0 1 48 0)">
                <Rama />
            </g>
        </svg>
    )
}