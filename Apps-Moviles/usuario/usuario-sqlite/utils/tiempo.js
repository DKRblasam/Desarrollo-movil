import { MIN_LOADER_MS } from "@/constants/config";

export const esperar = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Ejecuta una operación asíncrona garantizando que tarde al menos `minimoMs`,
 * tanto si termina bien como si falla. Sirve para que el loader sea visible.
 */
export async function conDuracionMinima(operacion, minimoMs = MIN_LOADER_MS) {
  const inicio = Date.now();

  try {
    return await operacion();
  } finally {
    await esperar(Math.max(0, minimoMs - (Date.now() - inicio)));
  }
}
