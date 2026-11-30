import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { View } from "react-native";

import Toast from "@/components/Toast";
import { TOAST_DURATION_MS } from "@/constants/config";

const ToastContext = createContext(null);

const ESTADO_INICIAL = {
  visible: false,
  type: "loading",
  title: "",
  message: "",
};

/**
 * Un único Toast para toda la app, montado en la raíz.
 * Así sobrevive a la navegación entre pantallas y no hay que repetir
 * estado ni temporizadores en cada pantalla.
 */
export function ToastProvider({ children }) {
  const [toast, setToast] = useState(ESTADO_INICIAL);
  const temporizador = useRef(null);

  const limpiarTemporizador = useCallback(() => {
    if (temporizador.current) {
      clearTimeout(temporizador.current);
      temporizador.current = null;
    }
  }, []);

  const hideToast = useCallback(() => {
    limpiarTemporizador();
    setToast((anterior) => ({ ...anterior, visible: false }));
  }, [limpiarTemporizador]);

  // type: "loading" | "success" | "error"
  // success y error se ocultan solos; loading permanece hasta el siguiente toast
  const showToast = useCallback(
    (type, title, message) => {
      limpiarTemporizador();
      setToast({ visible: true, type, title, message });

      if (type !== "loading") {
        temporizador.current = setTimeout(() => {
          temporizador.current = null;
          setToast((anterior) => ({ ...anterior, visible: false }));
        }, TOAST_DURATION_MS);
      }
    },
    [limpiarTemporizador],
  );

  useEffect(() => limpiarTemporizador, [limpiarTemporizador]);

  const valor = useMemo(
    () => ({ showToast, hideToast }),
    [showToast, hideToast],
  );

  return (
    <ToastContext.Provider value={valor}>
      <View style={{ flex: 1 }}>
        {children}
        <Toast {...toast} />
      </View>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const contexto = useContext(ToastContext);

  if (!contexto) {
    throw new Error("useToast debe usarse dentro de <ToastProvider>");
  }

  return contexto;
}
