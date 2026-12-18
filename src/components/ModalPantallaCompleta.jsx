import { useState, useEffect } from 'react'
/*
    createPortal viene de react-dom (no de react) porque trabaja con el DOM real.
    createPortal(jsx, elementoDestino) pinta ese JSX dentro de elementoDestino.
*/
import { createPortal } from 'react-dom'

function ModalPantallaCompleta({ titulo, onCerrar, children }) {
    const [cerrando, setCerrando] = useState(false)

    useEffect(() => {
        const overflowAnterior = document.body.style.overflow
        document.body.style.overflow = 'hidden'

        return () => {
            document.body.style.overflow = overflowAnterior
        }
    }, [])

    function manejarFinAnimacion(evento) {
        if (evento.target !== evento.currentTarget) return
        if (cerrando) {
            onCerrar()
        }
    }

    /*
        Para React, el modal sigue siendo HIJO de quien lo usa: recibe sus props,
        y los eventos y el estado funcionan igual. Solo cambia DÓNDE aparece en el HTML.
        Como cada modal se añade al final del <body>, el último que se abre
        queda encima de los anteriores.
    */
    return createPortal(
        <div
            role="dialog"
            aria-modal="true"
            onAnimationEnd={manejarFinAnimacion}
            className={`fixed inset-0 z-30 overflow-y-auto bg-fondo ${cerrando ? 'modal-salida' : 'modal-entrada'}`}
        >
            <div className="mx-auto max-w-md px-4 pb-32">
                <header className="sticky top-0 z-10 flex items-center gap-3 bg-fondo/95 py-4 backdrop-blur">
                    <button
                        onClick={() => setCerrando(true)}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/5 text-lg"
                        aria-label="Cerrar"
                    >
                        ✕
                    </button>
                    <h2 className="truncate text-lg font-semibold">{titulo}</h2>
                </header>

                {children}
            </div>
        </div>,
        document.body,
    )
}

export default ModalPantallaCompleta