import { useState, useEffect, useRef } from "react";

export function useAsync(asyncFunction, deps = []) {
  const [state, setState] = useState({
    status: "idle",
    data: null,
    error: null,
  });

  const requestIdRef = useRef(0);
  // La función es una que devuelve una promesa que 
  // resuelve con los datos. Se pasa por referencia para
  // evitar que se vuelva a ejecutar al cambiar el estado.
  const asyncFunctionRef = useRef(asyncFunction);
  asyncFunctionRef.current = asyncFunction;

  useEffect(() => {
    // Incrementamos el id de solicitud para que, si el componente
    // se desmonta y se vuelve a montar rápido, las respuestas
    // anteriores no se apliquen (evita race conditions).
    const requestId = ++requestIdRef.current;
    const controller = new AbortController();

    setState({ status: "loading", data: null, error: null });

    Promise.resolve()
      .then(() => asyncFunctionRef.current({ signal: controller.signal }))
      .then((data) => {
        // Si el id de la solicitud ya no coincide con el ref actual,
        // significa que se inició otra solicitud más nueva y esta
        // respuesta ya no es relevante. La descartamos.
        if (requestId !== requestIdRef.current) return;
        setState({ status: "success", data, error: null });
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        if (requestId !== requestIdRef.current) return;
        setState({ status: "error", data: null, error });
      });

    return () => controller.abort();
  }, deps);

  return state;
}