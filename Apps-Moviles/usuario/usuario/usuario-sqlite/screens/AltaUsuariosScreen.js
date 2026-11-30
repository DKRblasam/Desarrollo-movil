import { useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  Keyboard,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useToast } from "@/context/ToastContext";
import { colores } from "@/constants/theme";
import UserService from "@/services/userService";
import { conDuracionMinima } from "@/utils/tiempo";
import { validarUsuario } from "@/utils/validaciones";

export default function AltaUsuariosScreen() {
  const { showToast } = useToast();

  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [guardando, setGuardando] = useState(false);

  const edadRef = useRef(null);

  const agregarUsuario = async () => {
    if (guardando) return;

    let datos;

    try {
      datos = validarUsuario({ nombre, edad });
    } catch (error) {
      showToast("error", "Datos incompletos", error.message);
      return;
    }

    setGuardando(true);

    try {
      showToast(
        "loading",
        "Guardando usuario...",
        "Registrando la información",
      );

      await conDuracionMinima(() => UserService.registrarUsuario(datos));

      setNombre("");
      setEdad("");

      showToast(
        "success",
        "¡Usuario registrado!",
        "El usuario se guardó correctamente",
      );
    } catch (error) {
      showToast(
        "error",
        "Error al registrar",
        error.message || "No se pudo guardar el usuario",
      );
    } finally {
      setGuardando(false);
    }
  };

  return (
    // La pestaña ya muestra su propio encabezado, por eso no se usa el borde "top"
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.card}>
            <Text style={styles.titulo}>Registro de Usuarios</Text>

            <TextInput
              style={styles.input}
              placeholder="Nombre del usuario"
              value={nombre}
              onChangeText={setNombre}
              returnKeyType="next"
              onSubmitEditing={() => edadRef.current?.focus()}
            />

            <TextInput
              ref={edadRef}
              style={styles.input}
              placeholder="Edad del usuario"
              keyboardType="numeric"
              value={edad}
              onChangeText={setEdad}
              returnKeyType="done"
              onSubmitEditing={Keyboard.dismiss}
            />

            <Pressable
              style={[styles.boton, guardando && styles.botonDeshabilitado]}
              onPress={agregarUsuario}
              disabled={guardando}
            >
              <Text style={styles.textoBoton}>Agregar Usuario</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colores.fondo,
  },

  flex: {
    flex: 1,
    width: "100%",
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
  },

  card: {
    width: "100%",
    backgroundColor: colores.superficie,
    padding: 25,
    borderRadius: 15,
    elevation: 5,
  },

  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
    color: colores.texto,
  },

  input: {
    height: 50,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 18,
    backgroundColor: colores.campo,
    fontSize: 16,
  },

  boton: {
    backgroundColor: colores.agregar,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  botonDeshabilitado: {
    opacity: 0.5,
  },

  textoBoton: {
    color: colores.blanco,
    fontSize: 17,
    fontWeight: "bold",
  },
});
