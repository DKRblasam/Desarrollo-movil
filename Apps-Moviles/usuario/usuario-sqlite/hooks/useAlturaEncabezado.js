import { useHeaderHeight } from "expo-router/build/react-navigation";

/**
 * Altura del encabezado del Stack (incluye la barra de estado).
 * En estas pantallas el encabezado se dibuja encima del contenido, así que
 * se usa como relleno superior para que el contenido empiece debajo.
 *
 * Es el mismo import que ya usaba el proyecto; se deja en un único archivo
 * porque es una ruta interna de expo-router que puede cambiar al actualizar.
 */
export function useAlturaEncabezado() {
  return useHeaderHeight();
}
