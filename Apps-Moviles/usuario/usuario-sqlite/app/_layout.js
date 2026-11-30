import { Stack } from "expo-router";

import { ToastProvider } from "@/context/ToastContext";

// expo-router ya envuelve la app en un SafeAreaProvider, no hace falta agregar otro.
export default function RootLayout() {
  return (
    <ToastProvider>
      <Stack>
        {/* Las pestañas son la pantalla principal; no llevan encabezado de Stack */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

        {/* Navegación de pila */}
        <Stack.Screen name="detalle" options={{ title: "Detalle de usuario" }} />
        <Stack.Screen
          name="actualiza"
          options={{ title: "Actualizar usuario" }}
        />
      </Stack>
    </ToastProvider>
  );
}
