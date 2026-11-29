// src/storage/localStorage.js
// Funciones para guardar, recuperar y eliminar usuarios del localStorage

const CLAVE_USUARIOS = "usuarios";

/**
 * Obtiene todos los usuarios almacenados.
 * @returns {Array} Lista de usuarios.
 */
export function obtenerUsuarios() {
  try {
    const datos = localStorage.getItem(CLAVE_USUARIOS);
    return datos ? JSON.parse(datos) : [];
  } catch (error) {
    console.error("Error al obtener usuarios:", error);
    return [];
  }
}

/**
 * Guarda la lista completa de usuarios en el almacenamiento.
 * @param {Array} usuarios - Lista de usuarios a guardar.
 */
function guardarUsuarios(usuarios) {
  try {
    localStorage.setItem(CLAVE_USUARIOS, JSON.stringify(usuarios));
  } catch (error) {
    console.error("Error al guardar usuarios:", error);
  }
}

/**
 * Agrega un nuevo usuario al almacenamiento.
 * @param {Object} usuario - Objeto con nombre y edad.
 * @returns {Object} El usuario creado con su id asignado.
 */
export function agregarUsuario(usuario) {
  const usuarios = obtenerUsuarios();
  const nuevoUsuario = {
    id: Date.now().toString(),
    nombre: usuario.nombre.trim(),
    edad: Number(usuario.edad),
  };
  usuarios.push(nuevoUsuario);
  guardarUsuarios(usuarios);
  return nuevoUsuario;
}

/**
 * Actualiza los datos de un usuario existente.
 * @param {string} id - ID del usuario a actualizar.
 * @param {Object} datosActualizados - Nuevos datos del usuario.
 * @returns {boolean} true si se actualizó, false si no se encontró.
 */
export function actualizarUsuario(id, datosActualizados) {
  const usuarios = obtenerUsuarios();
  const index = usuarios.findIndex((u) => u.id === id);
  if (index === -1) return false;

  usuarios[index] = {
    ...usuarios[index],
    nombre: datosActualizados.nombre.trim(),
    edad: Number(datosActualizados.edad),
  };
  guardarUsuarios(usuarios);
  return true;
}

/**
 * Elimina un usuario por su ID.
 * @param {string} id - ID del usuario a eliminar.
 * @returns {boolean} true si se eliminó, false si no se encontró.
 */
export function eliminarUsuario(id) {
  const usuarios = obtenerUsuarios();
  const nuevaLista = usuarios.filter((u) => u.id !== id);
  if (nuevaLista.length === usuarios.length) return false;
  guardarUsuarios(nuevaLista);
  return true;
}

/**
 * Busca un usuario por su ID.
 * @param {string} id - ID del usuario.
 * @returns {Object|null} El usuario encontrado o null.
 */
export function obtenerUsuarioPorId(id) {
  const usuarios = obtenerUsuarios();
  return usuarios.find((u) => u.id === id) || null;
}
