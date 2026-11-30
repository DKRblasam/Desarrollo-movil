// Reglas de validación únicas. Las usan el servicio y las pantallas.

export function validarId(id) {
  const numero = Number(id);

  if (!Number.isInteger(numero) || numero <= 0) {
    throw new Error("ID inválido");
  }

  return numero;
}

/**
 * Valida y normaliza los datos de un usuario.
 * Devuelve { nombre, edad } con el nombre sin espacios sobrantes
 * y la edad como número entero.
 */
export function validarUsuario({ nombre, edad } = {}) {
  const nombreLimpio = String(nombre ?? "").trim();

  if (!nombreLimpio) {
    throw new Error("El nombre es obligatorio");
  }

  const edadTexto = String(edad ?? "").trim();

  if (!/^\d+$/.test(edadTexto) || Number(edadTexto) <= 0) {
    throw new Error("La edad debe ser un número entero mayor que 0");
  }

  return { nombre: nombreLimpio, edad: Number(edadTexto) };
}
