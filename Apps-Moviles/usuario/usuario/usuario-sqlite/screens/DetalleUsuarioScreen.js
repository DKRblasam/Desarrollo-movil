import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Modal,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, router } from "expo-router";

import { PAUSA_CONFIRMACION_MS } from "@/constants/config";
import { colores } from "@/constants/theme";
import { useToast } from "@/context/ToastContext";
import { useAlturaEncabezado } from "@/hooks/useAlturaEncabezado";
import { useUsuario } from "@/hooks/useUsuario";
import UserService from "@/services/userService";
import { conDuracionMinima, esperar } from "@/utils/tiempo";

export default function DetalleUsuarioScreen() {
  const { id } = useLocalSearchParams();
  const { showToast } = useToast();
  const alturaEncabezado = useAlturaEncabezado();

  const { usuario, cargando, error } = useUsuario(id);

  const [modalVisible, setModalVisible] = useState(false);
  const [eliminando, setEliminando] = useState(false);

  const irAActualizar = () => {
    router.push({ pathname: "/actualiza", params: { id: String(usuario.id) } });
  };

  const confirmarEliminacion = async () => {
    if (eliminando) return;

    setEliminando(true);
    setModalVisible(false);

    try {
      showToast(
        "loading",
        "Eliminando usuario...",
        "Actualizando la base de datos",
      );

      await conDuracionMinima(() => UserService.eliminarUsuario(usuario.id));

      showToast(
        "success",
        "¡Usuario eliminado!",
        `${usuario.nombre} se eliminó correctamente`,
      );

      // Tiempo para que se vea la confirmación antes de salir
      await esperar(PAUSA_CONFIRMACION_MS);

      router.navigate("/(tabs)/consulta");
    } catch (err) {
      showToast(
        "error",
        "Error al eliminar",
        err.message || "No se pudo eliminar el usuario",
      );

      setEliminando(false);
    }
  };

  // Estados de carga y error antes de mostrar el detalle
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
      <Text style={styles.titulo}>Detalles del Usuario</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Nombre</Text>
        <Text style={styles.valor}>{usuario.nombre}</Text>

        <View style={styles.linea} />

        <Text style={styles.label}>Edad</Text>
        <Text style={styles.valor}>{usuario.edad} años</Text>

        <View style={styles.linea} />

        <View style={styles.contenedorBotones}>
          <Pressable
            style={[
              styles.botonActualizar,
              eliminando && styles.botonDeshabilitado,
            ]}
            onPress={irAActualizar}
            disabled={eliminando}
          >
            <Text style={styles.textoBotonActualizar}>Actualizar</Text>
          </Pressable>

          <Pressable
            style={[
              styles.botonEliminar,
              eliminando && styles.botonDeshabilitado,
            ]}
            onPress={() => setModalVisible(true)}
            disabled={eliminando}
          >
            <Text style={styles.textoBotonEliminar}>Eliminar</Text>
          </Pressable>
        </View>
      </View>

      {/* Modal de confirmación */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalFondo}>
          <View style={styles.modalContenido}>
            <Text style={styles.modalTitulo}>Confirmar eliminación</Text>

            <Text style={styles.modalTexto}>
              ¿Estás seguro de que deseas eliminar al usuario {usuario.nombre}?
            </Text>

            <View style={styles.modalBotones}>
              <Pressable
                style={styles.botonCancelar}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.textoCancelar}>Cancelar</Text>
              </Pressable>

              <Pressable
                style={styles.botonConfirmar}
                onPress={confirmarEliminacion}
              >
                <Text style={styles.textoConfirmar}>Sí, eliminar</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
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

    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
  },

  label: {
    fontSize: 14,
    color: colores.textoTenue,
    marginBottom: 5,
  },

  valor: {
    fontSize: 20,
    fontWeight: "bold",
    color: colores.texto,
  },

  linea: {
    height: 1,
    backgroundColor: colores.bordeSuave,
    marginVertical: 18,
  },

  contenedorBotones: {
    marginTop: 25,
    alignItems: "center",
    gap: 10,
  },

  botonActualizar: {
    backgroundColor: colores.advertencia,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
    width: 140,
  },

  textoBotonActualizar: {
    color: colores.texto,
    fontSize: 14,
    fontWeight: "bold",
  },

  botonEliminar: {
    backgroundColor: colores.peligro,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
    width: 140,
  },

  textoBotonEliminar: {
    color: colores.blanco,
    fontSize: 14,
    fontWeight: "bold",
  },

  botonDeshabilitado: {
    opacity: 0.5,
  },

  modalFondo: {
    flex: 1,
    backgroundColor: colores.overlay,
    justifyContent: "center",
    alignItems: "center",
  },

  modalContenido: {
    width: "85%",
    backgroundColor: colores.superficie,
    borderRadius: 15,
    padding: 25,
    alignItems: "center",
  },

  modalTitulo: {
    fontSize: 22,
    fontWeight: "bold",
    color: colores.peligro,
    marginBottom: 15,
  },

  modalTexto: {
    fontSize: 16,
    color: colores.textoSecundario,
    textAlign: "center",
    marginBottom: 25,
  },

  modalBotones: {
    flexDirection: "row",
    gap: 15,
  },

  botonCancelar: {
    backgroundColor: colores.bordeSuave,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },

  textoCancelar: {
    color: colores.texto,
    fontWeight: "bold",
  },

  botonConfirmar: {
    backgroundColor: colores.peligro,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },

  textoConfirmar: {
    color: colores.blanco,
    fontWeight: "bold",
  },
});
