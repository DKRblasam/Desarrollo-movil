import React from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInDown, FadeOutUp } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colores } from "@/constants/theme";

const CONFIG = {
  loading: {
    icon: null,
    color: colores.textoToast,
    title: "Procesando...",
    message: "Por favor espera",
  },
  success: {
    icon: "checkmark-circle",
    color: colores.exito,
    title: "Operación exitosa",
    message: "Los datos se guardaron correctamente",
  },
  error: {
    icon: "close-circle",
    color: colores.peligro,
    title: "Ocurrió un error",
    message: "No se pudo completar la operación",
  },
};

/**
 * Componente puramente visual. El contenedor se mantiene montado y solo
 * el cuerpo aparece/desaparece, así la animación de salida sí se ejecuta.
 */
export default function Toast({ visible, type = "loading", title, message }) {
  const insets = useSafeAreaInsets();
  const actual = CONFIG[type] ?? CONFIG.loading;

  return (
    <View style={[styles.contenedor, { top: insets.top + 8 }]}>
      {visible && (
        <Animated.View
          entering={FadeInDown.duration(250)}
          exiting={FadeOutUp.duration(200)}
          style={styles.toast}
        >
          {type === "loading" ? (
            <ActivityIndicator size="small" color={actual.color} />
          ) : (
            <Ionicons name={actual.icon} size={23} color={actual.color} />
          )}

          <View style={styles.contenido}>
            <Text style={styles.titulo}>{title || actual.title}</Text>
            <Text style={styles.mensaje}>{message || actual.message}</Text>
          </View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    position: "absolute",
    right: 16,
    zIndex: 9999,
    pointerEvents: "none",
  },

  toast: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colores.superficie,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    width: 290,
    gap: 12,

    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },

    borderWidth: 1,
    borderColor: colores.bordeToast,
  },

  contenido: {
    flex: 1,
  },

  titulo: {
    fontSize: 14,
    fontWeight: "600",
    color: colores.texto,
  },

  mensaje: {
    fontSize: 12,
    color: colores.textoToast,
    marginTop: 3,
  },
});
