// StrictMode: modo de desarrollo que avisa de errores comunes (no afecta a producción)
import { StrictMode } from 'react'
// createRoot conecta React con el DOM real del navegador
import { createRoot } from 'react-dom/client'
// Importar un CSS aquí lo aplica a TODA la app
import './index.css'
import App from './App.jsx'

/*
    1. Busca el <div id="root"> que está en index.html
    2. Crea ahí la "raíz" de React
    3. Pinta <App /> dentro. Todo lo demás cuelga de App.
*/
createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
    </StrictMode>,
)