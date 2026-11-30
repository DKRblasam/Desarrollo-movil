/**
 * Indica si dos listas de usuarios son iguales.
 * Compara por id, sin depender del orden de las posiciones.
 */
export function usuariosIguales(anteriores, nuevos) {
  if (anteriores.length !== nuevos.length) return false;

  const porId = new Map(anteriores.map((u) => [String(u.id), u]));

  return nuevos.every((nuevo) => {
    const anterior = porId.get(String(nuevo.id));

    return (
      anterior !== undefined &&
      anterior.nombre === nuevo.nombre &&
      Number(anterior.edad) === Number(nuevo.edad)
    );
  });
}
