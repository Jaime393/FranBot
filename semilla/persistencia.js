// Persistencia OPCIONAL sobre el núcleo: IndexedDB si existe, memoria si no.
// El oráculo no depende de esto; sin capa, germina igual (solo no recuerda
// entre sesiones). Sin claves, sin red: todo queda en el dispositivo.

export function crearMemoria() {
  let guardados = [];
  return {
    tipo: "memoria",
    disponible: false,
    async cargar() { return structuredClone(guardados); },
    async guardar(pares) { guardados = structuredClone(pares || []); return true; },
    async borrar() { guardados = []; return true; },
  };
}

const promesaPeticion = (peticion) =>
  new Promise((resolver, rechazar) => {
    peticion.onsuccess = () => resolver(peticion.result);
    peticion.onerror = () => rechazar(peticion.error || new Error("IndexedDB"));
  });

export function crearPersistenciaIDB({
  indexedDB = globalThis.indexedDB,
  nombre = "franbot-semilla",
  almacen = "estado",
} = {}) {
  if (!indexedDB) return crearMemoria();
  let dbPromesa = null;
  const abrir = () => {
    if (!dbPromesa) {
      dbPromesa = new Promise((resolver, rechazar) => {
        const peticion = indexedDB.open(nombre, 1);
        peticion.onupgradeneeded = () => {
          const db = peticion.result;
          if (!db.objectStoreNames.contains(almacen))
            db.createObjectStore(almacen, { keyPath: "clave" });
        };
        peticion.onsuccess = () => resolver(peticion.result);
        peticion.onerror = () => rechazar(peticion.error || new Error("IndexedDB"));
      });
    }
    return dbPromesa;
  };
  const tienda = async (modo) => (await abrir()).transaction(almacen, modo).objectStore(almacen);
  return {
    tipo: "indexeddb",
    disponible: true,
    async cargar() {
      const fila = await promesaPeticion((await tienda("readonly")).get("pares"));
      return Array.isArray(fila?.pares) ? fila.pares : [];
    },
    async guardar(pares) {
      await promesaPeticion((await tienda("readwrite")).put({ clave: "pares", pares: pares || [] }));
      return true;
    },
    async borrar() {
      await promesaPeticion((await tienda("readwrite")).delete("pares"));
      return true;
    },
  };
}
