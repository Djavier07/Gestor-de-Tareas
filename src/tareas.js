const ESTADOS = ["pendiente", "en_progreso", "completada"];

export function agregarTarea(tareas, titulo) {
    if (typeof titulo !== "string" || titulo.trim() === "") throw new Error("El título no puede estar vacío.");
    const id = tareas.length === 0 ? 1 : Math.max(...tareas.map(t => t.id)) + 1;
    return [...tareas, { id, titulo: titulo.trim(), estado: "pendiente" }];
}
export function listarTareas(tareas) { return [...tareas]; }
export function buscarTareaPorId(tareas, id) { return tareas.find(t => t.id === id) ?? null; }
export function actualizarEstadoTarea(tareas, id, estado) {
    if (!ESTADOS.includes(estado)) throw new Error("Estado inválido.");
    if (!tareas.some(t => t.id === id)) throw new Error("La tarea no existe.");
    return tareas.map(t => t.id === id ? { ...t, estado } : t);
}
export function eliminarTarea(tareas, id) { return tareas.filter(t => t.id !== id); }
export function filtrarPorEstado(tareas, estado) {
    if (!ESTADOS.includes(estado)) throw new Error("Estado inválido.");
    return tareas.filter(t => t.estado === estado);
}
export function obtenerResumen(tareas) {
    return tareas.reduce((r, t) => { r[t.estado]++; return r; },
        { pendiente: 0, en_progreso: 0, completada: 0 });
}
export function hayTareasPendientes(tareas) { return tareas.some(t => t.estado === "pendiente"); }
export function estanTodasCompletadas(tareas) {
    return tareas.length > 0 && tareas.every(t => t.estado === "completada");
}
export function ordenarTareasPorTitulo(tareas) {
    return [...tareas].sort((a, b) => a.titulo.localeCompare(b.titulo, "es", { sensitivity: "base" }));
}
export function obtenerTitulos(tareas) { return tareas.map(t => t.titulo); }
