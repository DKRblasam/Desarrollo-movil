import { initDB } from "@/db/database";

// estado = 1 → usuario activo, estado = 0 → eliminado (borrado lógico)
const UserRepos = {
  // Obtener todos los usuarios activos
  async findAll() {
    const db = await initDB();

    return await db.getAllAsync(
      "SELECT id, nombre, edad FROM usuarios WHERE estado = 1 ORDER BY id DESC",
    );
  },

  // Obtener un usuario activo por ID (null si no existe)
  async findById(id) {
    const db = await initDB();

    return await db.getFirstAsync(
      "SELECT id, nombre, edad FROM usuarios WHERE id = ? AND estado = 1",
      [id],
    );
  },

  // Crear usuario
  async create({ nombre, edad }) {
    const db = await initDB();

    return await db.runAsync(
      "INSERT INTO usuarios (nombre, edad) VALUES (?, ?)",
      [nombre, edad],
    );
  },

  // Actualizar usuario activo
  async update(id, { nombre, edad }) {
    const db = await initDB();

    const result = await db.runAsync(
      "UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ? AND estado = 1",
      [nombre, edad, id],
    );

    if (result.changes === 0) {
      throw new Error("Usuario no encontrado");
    }

    return result;
  },

  // Eliminar usuario (borrado lógico)
  async delete(id) {
    const db = await initDB();

    const result = await db.runAsync(
      "UPDATE usuarios SET estado = 0 WHERE id = ? AND estado = 1",
      [id],
    );

    if (result.changes === 0) {
      throw new Error("Usuario no encontrado");
    }

    return result;
  },
};

export default UserRepos;
