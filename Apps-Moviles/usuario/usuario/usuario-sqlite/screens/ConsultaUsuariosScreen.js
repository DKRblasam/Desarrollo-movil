import React, { useCallback, useRef, useState } from "react";
import { Text, FlatList, StyleSheet, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useFocusEffect } from "expo-router";

import UsuarioCard from "@/components/UsuarioCard";
import { MIN_LOADER_MS } from "@/constants/config";
import { colores } from "@/constants/theme";
import { useToast } from "@/context/ToastContext";
import UserService from "@/services/userService";
import { esperar } from "@/utils/tiempo";
import { usuariosIguales } from "@/utils/usuarios";

export default function ConsultaUsuariosScreen() {
  const { showToast, hideToast } = useToast();

  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);

  // Última lista aplicada. null = todavía no se ha cargado nada.
  const ultimaLista = useRef(null);

  // Cada vez que la pantalla recupera el foco se consulta SQLite en silencio.
  // Solo si hay diferencias se muestra loader y confirmación.
  useFocusEffect(
    useCallback(() => {
      let activo = true;

      const sincronizar = async () => {
        try {
          const nuevos = await UserService.obtenerUsuarios();

          if (!activo) return;

          const anteriores = ultimaLista.current;

          // Primera carga: se muestra la lista sin notificaciones
          if (anteriores === null) {
            ultimaLista.current = nuevos;
            setUsuarios(nuevos);
            setCargando(false);
            return;
          }

          // Sin cambios: no se muestra nada
          if (usuariosIguales(anteriores, nuevos)) return;

          showToast(
            "loading",
            "Actualizando usuarios...",
            "Se detectaron cambios",
          );

          await esperar(MIN_LOADER_MS);

          ultimaLista.current = nuevos;
          setUsuarios(nuevos);

          // Si el usuario se fue de la pantalla, solo se retira el loader
          if (activo) {
            showToast(
              "success",
              "Lista actualizada",
              `${nuevos.length} usuarios encontrados`,
            );
          } else {
            hideToast();
          }
        } catch (error) {
          setCargando(false);

          if (!activo) return;

          showToast(
            "error",
            "Error de consulta",
            error.message || "No se pudieron obtener los usuarios",
          );
        }
      };

      sincronizar();

      return () => {
        activo = false;
      };
    }, [showToast, hideToast]),
  );

  const abrirDetalle = useCallback((usuario) => {
    router.push({
      pathname: "/detalle",
      params: { id: String(usuario.id) },
    });
  }, []);

  const renderTarjeta = useCallback(
    ({ item }) => <UsuarioCard usuario={item} onPress={abrirDetalle} />,
    [abrirDetalle],
  );

  return (
    // La pestaña ya muestra su propio encabezado, por eso no se usa el borde "top"
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      <Text style={styles.titulo}>Lista de Usuarios</Text>

      {cargando ? (
        <ActivityIndicator style={styles.cargando} color={colores.textoToast} />
      ) : (
        <FlatList
          data={usuarios}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderTarjeta}
          initialNumToRender={5}
          maxToRenderPerBatch={5}
          windowSize={5}
          updateCellsBatchingPeriod={50}
          removeClippedSubviews={true}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.lista}
          ListEmptyComponent={
            <Text style={styles.vacio}>No hay usuarios registrados</Text>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colores.fondo,
    padding: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: colores.texto,
    marginBottom: 20,
  },

  lista: {
    paddingBottom: 20,
    flexGrow: 1,
  },

  cargando: {
    marginTop: 30,
  },

  vacio: {
    textAlign: "center",
    color: colores.textoTenue,
    marginTop: 30,
    fontSize: 15,
  },
});
