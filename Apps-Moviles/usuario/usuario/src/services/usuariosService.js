// src/services/usuariosService.js
// Validaciones y lógica de negocio para el manejo de usuarios

import {
  agregarUsuario,
  actualizarUsuario,
  eliminarUsuario,
  obtenerUsuarios,
  obtenerUsuarioPorId,
} from "@/storage/localStorage";

/**
 * Valida los campos de un usuario.
 * @param {string} nombre
 * @param {string|number} edad
 * @returns {string|null} Mensaje de error o null si es válido.
 */
function validarCampos(nombre, edad) {
  if (!nombre || nombre.trim() === "") {
    return "El nombre no puede estar vacío.";
  }
  if (nombre.trim().length < 2) {
    return "El nombre debe tener al menos 2 caracteres.";
  }
  const edadNum = Number(edad);
  if (!edad && edad !== 0) {
    return "La edad no puede estar vacía.";
  }
  if (isNaN(edadNum) || !Number.isInteger(edadNum)) {
    return "La edad debe ser un número entero.";
  }
  if (edadNum < 1 || edadNum > 120) {
    return "La edad debe estar entre 1 y 120 años.";
  }
  return null;
}

/**
 * Registra un nuevo usuario tras validar sus campos.
 * @param {string} nombre
 * @param {string|number} edad
 * @returns {{ exito: boolean, mensaje: string, usuario?: Object }}
 */
export function registrarUsuario(nombre, edad) {
  const error = validarCampos(nombre, edad);
  if (error) return { exito: false, mensaje: error };

  const usuario = agregarUsuario({ nombre, edad });
  return { exito: true, mensaje: "Usuario registrado correctamente.", usuario };
}

/**
 * Obtiene todos los usuarios guardados.
 * @returns {Array}
 */
export function listarUsuarios() {
  return obtenerUsuarios();
}

/**
 * Obtiene un usuario por su ID.
 * @param {string} id
 * @returns {Object|null}
 */
export function obtenerUsuario(id) {
  return obtenerUsuarioPorId(id);
}

/**
 * Actualiza un usuario tras validar sus campos.
 * @param {string} id
 * @param {string} nombre
 * @param {string|number} edad
 * @returns {{ exito: boolean, mensaje: string }}
 */
export function modificarUsuario(id, nombre, edad) {
  const error = validarCampos(nombre, edad);
  if (error) return { exito: false, mensaje: error };

  const actualizado = actualizarUsuario(id, { nombre, edad });
  if (!actualizado) return { exito: false, mensaje: "Usuario no encontrado." };

  return { exito: true, mensaje: "Usuario actualizado correctamente." };
}

/**
 * Elimina un usuario por su ID.
 * @param {string} id
 * @returns {{ exito: boolean, mensaje: string }}
 */
export function borrarUsuario(id) {
  const eliminado = eliminarUsuario(id);
  if (!eliminado) return { exito: false, mensaje: "Usuario no encontrado." };
  return { exito: true, mensaje: "Usuario eliminado correctamente." };
}
