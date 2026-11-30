import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, router } from "expo-router";

import { colores } from "@/constants/theme";
import { useToast } from "@/context/ToastContext";
import { useAlturaEncabezado } from "@/hooks/useAlturaEncabezado";
import { useUsuario } from "@/hooks/useUsuario";
import UserService from "@/services/userService";
import { conDuracionMinima } from "@/utils/tiempo";
import { validarUsuario } from "@/utils/validaciones";

export default function ActualizarUsuarioScreen() {
  const { id } = useLocalSearchParams();
  const { showToast } = useToast();
  const alturaEncabezado = useAlturaEncabezado();

  const { usuario, cargando, error } = useUsuario(id);

  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [guardando, setGuardando] = useState(false);

  // El formulario se rellena una sola vez con los datos de SQLite
  const formularioIniciado = useRef(false);

  useEffect(() => {
    if (usuario && !formularioIniciado.current) {
      formularioIniciado.current = true;
      setNombre(usuario.nombre);
      setEdad(String(usuario.edad));
    }
  }, [usuario]);

  const actualizarUsuario = async () => {
    if (guardando || !usuario) return;

    let datos;

    try {
      datos = validarUsuario({ nombre, edad });
    } catch (err) {
      showToast("error", "Datos incompletos", err.message);
      return;
    }

    setGuardando(true);

    try {
      showToast(
        "loading",
        "Actualizando usuario...",
        "Guardando los cambios",
      );

      await conDuracionMinima(() =>
        UserService.actualizarUsuario(usuario.id, datos),
      );

      // El Toast es global: sigue visible al volver a la pantalla de detalle,
      // que vuelve a consultar SQLite al recuperar el foco.
      showToast(
        "success",
        "¡Usuario actualizado!",
        "Los cambios se guardaron correctamente",
      );

      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace({ pathname: "/detalle", params: { id: String(usuario.id) } });
      }
    } catch (err) {
      showToast(
        "error",
        "Error al actualizar",
        err.message || "No se pudo actualizar el usuario",
      );

      setGuardando(false);
    }
  };

  if (cargando) {
    return (
      <SafeAreaView
        style={[styles.centrado, { paddingTop: alturaEncabezado }]}
        edges={["left", "right", "bottom"]}
      >
        <ActivityIndicator color={colores.textoToast} />
      </SafeAreaView>
    );
  }

  if (error || !usuario) {
    return (
      <SafeAreaView
        style={[styles.centrado, { paddingTop: alturaEncabezado }]}
        edges={["left", "right", "bottom"]}
      >
        <Text style={styles.textoError}>{error || "Usuario no encontrado"}</Text>

        <Pressable style={styles.botonVolver} onPress={() => router.back()}>
          <Text style={styles.textoVolver}>Volver</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    // El encabezado del Stack queda encima: el relleno superior sale de su altura
    <SafeAreaView
      style={[styles.container, { paddingTop: alturaEncabezado + 20 }]}
      edges={["left", "right", "bottom"]}
    >
      <Text style={styles.titulo}>Actualizar Usuario</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Nombre</Text>

        <TextInput
          style={styles.input}
          value={nombre}
          onChangeText={setNombre}
          placeholder="Nombre"
        />

        <Text style={styles.label}>Edad</Text>

        <TextInput
          style={styles.input}
          value={edad}
          onChangeText={setEdad}
          placeholder="Edad"
          keyboardType="numeric"
        />

        <Pressable
          style={[styles.boton, guardando && styles.botonDeshabilitado]}
          onPress={actualizarUsuario}
          disabled={guardando}
        >
          <Text style={styles.textoBoton}>Guardar cambios</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colores.fondo,
    padding: 20,
  },

  centrado: {
    flex: 1,
    backgroundColor: colores.fondo,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    gap: 15,
  },

  textoError: {
    fontSize: 16,
    color: colores.textoTenue,
    textAlign: "center",
  },

  botonVolver: {
    backgroundColor: colores.bordeSuave,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
  },

  textoVolver: {
    color: colores.texto,
    fontWeight: "bold",
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: colores.texto,
    marginBottom: 25,
  },

  card: {
    backgroundColor: colores.superficie,
    borderRadius: 15,
    padding: 25,
    elevation: 5,
  },

  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: colores.textoEtiqueta,
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
  },

  boton: {
    backgroundColor: colores.advertencia,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },

  botonDeshabilitado: {
    opacity: 0.5,
  },

  textoBoton: {
    color: colores.texto,
    fontSize: 16,
    fontWeight: "bold",
  },
});
