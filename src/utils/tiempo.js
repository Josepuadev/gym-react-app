/*
    Archivo de UTILIDADES: JavaScript puro, sin React ni JSX.
    Lo separamos para reutilizar estas funciones desde cualquier componente.

    Aquí usamos "export" CON NOMBRE (sin default) porque exportamos varias cosas.
    Se importan con llaves: import { formatearReloj } from '../utils/tiempo.js'
*/

// 95 → "1:35"  (formato reloj, para el temporizador de descanso)
export function formatearReloj(totalSegundos) {
    const minutos = Math.floor(totalSegundos / 60)
    const segundos = totalSegundos % 60   // % = resto de la división

    // padStart rellena por la izquierda hasta 2 caracteres: "5" → "05"
    return `${minutos}:${String(segundos).padStart(2, '0')}`
}

// 482 → "8min 2s"   90 → "1min 30s"   3720 → "1h 2min"
export function formatearDuracion(totalSegundos) {
    const horas = Math.floor(totalSegundos / 3600)
    const minutos = Math.floor((totalSegundos % 3600) / 60)
    const segundos = totalSegundos % 60

    // Varios "return" tempranos: el primero que se cumpla termina la función
    if (horas > 0) {
        return `${horas}h ${minutos}min`
    }
    if (minutos > 0) {
        return segundos > 0 ? `${minutos}min ${segundos}s` : `${minutos}min`
    }
    return `${segundos}s`
}