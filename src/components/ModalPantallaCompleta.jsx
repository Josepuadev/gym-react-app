import { useState, useEffect } from 'react'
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

    return createPortal(
        <div
            role="dialog"
            aria-modal="true"
            onAnimationEnd={manejarFinAnimacion}
            className={`fixed inset-0 z-30 overflow-y-auto bg-fondo ${cerrando ? 'modal-salida' : 'modal-entrada'}`}
        >
            <div className="mx-auto max-w-md px-4 pb-32">
                <header className="sticky top-0 z-10 bg-fondo/95 pt-4 backdrop-blur">
                    <div className="flex items-center gap-3 pb-4">
                        {/* X cuadrada con borde de bronce, en vez del círculo gris */}
                        <button
                            onClick={() => setCerrando(true)}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-acento/30 text-acento"
                            aria-label="Cerrar"
                        >
                            ✕
                        </button>
                        <h2 className="titulo truncate text-sm">{titulo}</h2>
                    </div>
                    {/* La greca hace de borde inferior de la cabecera */}
                    <div className="greca text-acento/25" />
                </header>

                <div className="pt-5">{children}</div>
            </div>
        </div>,
        document.body,
    )
}

export default ModalPantallaCompleta