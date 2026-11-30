import * as SQLite from "expo-sqlite";

const DB_NAME = "usuarios-app.db";

let dbPromise = null;

async function abrirYPrepararDB() {
  const db = await SQLite.openDatabaseAsync(DB_NAME);

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      edad INTEGER NOT NULL,
      estado INTEGER NOT NULL DEFAULT 1,
      timestamp TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);

  return db;
}

/**
 * Devuelve la base de datos lista para usar.
 * Se abre y se crea la tabla una sola vez; las demás llamadas
 * reutilizan la misma promesa.
 */
export function initDB() {
  if (!dbPromise) {
    dbPromise = abrirYPrepararDB().catch((error) => {
      dbPromise = null;
      throw error;
    });
  }

  return dbPromise;
}

export async function closeDB() {
  if (!dbPromise) return;

  const promesa = dbPromise;
  dbPromise = null;

  const db = await promesa;
  await db.closeAsync();
}
