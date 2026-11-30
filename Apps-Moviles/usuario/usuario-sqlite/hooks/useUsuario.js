import { useCallback, useState } from "react";
import { useFocusEffect } from "expo-router";

import UserService from "@/services/userService";

/**
 * Carga un usuario desde SQLite por su id y lo vuelve a consultar cada vez
 * que la pantalla recupera el foco (por ejemplo, al volver de "Actualizar").
 * La base de datos es la única fuente de verdad: no se pasan datos por params.
 */
export function useUsuario(idParam) {
  const id = Array.isArray(idParam) ? idParam[0] : idParam;

  const [estado, setEstado] = useState({
    usuario: null,
    cargando: true,
    error: null,
  });

  useFocusEffect(
    useCallback(() => {
      let activo = true;

      const cargar = async () => {
        try {
          const usuario = await UserService.obtenerUsuario(id);

          if (!activo) return;

          setEstado({
            usuario,
            cargando: false,
            error: usuario ? null : "Usuario no encontrado",
          });
        } catch (error) {
          if (!activo) return;

          setEstado({
            usuario: null,
            cargando: false,
            error: error.message || "No se pudo cargar el usuario",
          });
        }
      };

      cargar();

      return () => {
        activo = false;
      };
    }, [id]),
  );

  return estado;
}
