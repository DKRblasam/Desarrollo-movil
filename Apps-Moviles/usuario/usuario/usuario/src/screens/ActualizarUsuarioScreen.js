import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from "react-native";

import { useLocalSearchParams, router } from "expo-router";
import { modificarUsuario } from "@/services/usuariosService";
import { useMensaje } from "@/components/MensajeProvider";

export default function ActualizarUsuarioScreen() {
  const params = useLocalSearchParams();
  const [nombre, setNombre] = useState(params.nombre);
  const [edad, setEdad] = useState(String(params.edad));
  const { mostrarMensaje } = useMensaje();

  const handleActualizar = () => {
    const resultado = modificarUsuario(params.id, nombre, edad);

    if (!resultado.exito) {
      mostrarMensaje("error", resultado.mensaje);
      return;
    }

    mostrarMensaje("exito", resultado.mensaje);
    router.replace({
      pathname: "/detalle",
      params: { id: params.id, nombre: nombre.trim(), edad: String(Number(edad)) },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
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

        <Pressable style={styles.boton} onPress={handleActualizar}>
          <Text style={styles.textoBoton}>Guardar cambios</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    padding: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#1F2937",
    marginBottom: 25,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 25,
    elevation: 5,
  },

  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#374151",
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
  },

  boton: {
    backgroundColor: "#FACC15",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },

  textoBoton: {
    color: "#1F2937",
    fontSize: 16,
    fontWeight: "bold",
  },
});
