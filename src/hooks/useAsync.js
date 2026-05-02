import { useState, useEffect, useRef, useCallback } from 'react'

export function useAsync(funcionAsync, dependencias = []) {
  const [estado, setEstado] = useState({
    status: 'idle',
    data: null,
    error: null,
  })

  // TODO: Implementar lógica para el manejo de estado asíncrono y errores
  // Esta funcion es un hook que vamos a usar para desde un principio evitar errores de estado asíncrono
  // de forma mas profesional y organizada.
  // Esta funcion recibe una funcion async y un array de dependencias.
  // La funcion async se ejecuta cuando el array de dependencias cambia.
  // La funcion async devuelve un objeto con el estado, el dato y el error.
  // El estado es un objeto con el status, el dato y el error.
  // El status es un string que puede ser 'idle', 'pending', 'success' o 'error'.

  return { ...estado }
}
