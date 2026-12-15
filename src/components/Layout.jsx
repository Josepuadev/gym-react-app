/*
    Outlet es un "hueco": ahí React Router pinta la ruta hija activa
    (Inicio, Rutinas o el detalle de una rutina).
*/
import { Outlet } from 'react-router'
import BarraNavegacion from './BarraNavegacion.jsx'

function Layout() {
    return (
        <>
            {/*
                <> </> es un FRAGMENT: agrupa varios elementos sin añadir
                un <div> extra al HTML (recuerda: el return necesita UNA raíz).
            */}

            {/* pb-28 deja espacio para que la barra fija no tape el contenido */}
            <main className="mx-auto min-h-screen max-w-md px-4 pb-28 pt-6">
                <Outlet />
            </main>

            <BarraNavegacion />
        </>
    )
}

export default Layout