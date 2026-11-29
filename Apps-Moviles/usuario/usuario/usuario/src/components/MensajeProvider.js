// src/components/MensajeProvider.js
// Avisos visuales (toast) que funcionan en el navegador.
// Reemplaza a Alert.alert, que en react-native-web no muestra nada.

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Animated, Platform, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const MensajeContext = createContext({
  mostrarMensaje: () => {},
});

const DURACION_MS = 2800;

export function MensajeProvider({ children }) {
  const [mensaje, setMensaje] = useState(null); // { tipo, texto }
  const opacidad = useRef(new Animated.Value(0)).current;
  const desplazamiento = useRef(new Animated.Value(-20)).current;
  const temporizador = useRef(null);
  const animacion = useRef(null); // animación en curso (entrada o salida)

  const ocultar = useCallback(() => {
    animacion.current = Animated.parallel([
      Animated.timing(opacidad, {
        toValue: 0,
        duration: 250,
        useNativeDriver: Platform.OS !== "web",
      }),
      Animated.timing(desplazamiento, {
        toValue: -20,
        duration: 250,
        useNativeDriver: Platform.OS !== "web",
      }),
    ]);
    // Solo se limpia el mensaje si la salida terminó completa. Si otro aviso
    // interrumpió la animación (finished = false), no se borra el aviso nuevo.
    animacion.current.start(({ finished }) => {
      if (finished) setMensaje(null);
    });
  }, [opacidad, desplazamiento]);

  /**
   * Muestra un aviso visual.
   * @param {"exito"|"error"} tipo
   * @param {string} texto
   */
  const mostrarMensaje = useCallback(
    (tipo, texto) => {
      if (temporizador.current) clearTimeout(temporizador.current);
      if (animacion.current) animacion.current.stop();

      setMensaje({ tipo, texto });
      opacidad.setValue(0);
      desplazamiento.setValue(-20);

      animacion.current = Animated.parallel([
        Animated.timing(opacidad, {
          toValue: 1,
          duration: 250,
          useNativeDriver: Platform.OS !== "web",
        }),
        Animated.timing(desplazamiento, {
          toValue: 0,
          duration: 250,
          useNativeDriver: Platform.OS !== "web",
        }),
      ]);
      animacion.current.start();

      temporizador.current = setTimeout(ocultar, DURACION_MS);
    },
    [opacidad, desplazamiento, ocultar],
  );

  useEffect(() => {
    return () => {
      if (temporizador.current) clearTimeout(temporizador.current);
    };
  }, []);

  const esExito = mensaje?.tipo === "exito";

  return (
    <MensajeContext.Provider value={{ mostrarMensaje }}>
      {children}

      {mensaje && (
        <View style={styles.contenedor} pointerEvents="none">
          <Animated.View
            style={[
              styles.toast,
              esExito ? styles.toastExito : styles.toastError,
              {
                opacity: opacidad,
                transform: [{ translateY: desplazamiento }],
              },
            ]}
          >
            <Ionicons
              name={esExito ? "checkmark-circle" : "alert-circle"}
              size={24}
              color="#FFFFFF"
            />
            <Text style={styles.texto}>{mensaje.texto}</Text>
          </Animated.View>
        </View>
      )}
    </MensajeContext.Provider>
  );
}

export function useMensaje() {
  return useContext(MensajeContext);
}

const styles = StyleSheet.create({
  contenedor: {
    position: "absolute",
    top: 20,
    left: 0,
    right: 0,
    alignItems: "center",
    zIndex: 9999,
    elevation: 9999,
    paddingHorizontal: 20,
  },

  toast: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 12,
    maxWidth: 480,
    width: "100%",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },

  toastExito: {
    backgroundColor: "#16A34A",
  },

  toastError: {
    backgroundColor: "#DC2626",
  },

  texto: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
