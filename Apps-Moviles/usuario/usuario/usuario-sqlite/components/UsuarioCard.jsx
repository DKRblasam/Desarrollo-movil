import React, { memo } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";

import { colores } from "@/constants/theme";

function UsuarioCard({ usuario, onPress }) {
  return (
    <Pressable
      onPress={() => onPress(usuario)}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <Text style={styles.nombre}>{usuario.nombre}</Text>

      <View style={styles.linea} />

      <Text style={styles.info}>Edad: {usuario.edad} años</Text>
    </Pressable>
  );
}

export default memo(UsuarioCard);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colores.superficie,
    borderRadius: 15,
    padding: 18,
    marginBottom: 15,

    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
  },

  cardPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.98 }],
  },

  nombre: {
    fontSize: 20,
    fontWeight: "bold",
    color: colores.primario,
  },

  linea: {
    height: 1,
    backgroundColor: colores.bordeSuave,
    marginVertical: 10,
  },

  info: {
    fontSize: 16,
    color: colores.textoSecundario,
  },
});
