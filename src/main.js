import {
    agregarTarea, listarTareas, buscarTareaPorId, actualizarEstadoTarea,
    eliminarTarea, filtrarPorEstado, obtenerResumen, hayTareasPendientes,
    estanTodasCompletadas, ordenarTareasPorTitulo, obtenerTitulos
} from "./tareas.js";

let tareas = [
    { id: 1, titulo: "Estudiar JavaScript", estado: "pendiente" },
    { id: 2, titulo: "Entregar actividad", estado: "en_progreso" },
    { id: 3, titulo: "Organizar apuntes", estado: "completada" }
];

console.log("=== GESTOR DE TAREAS ===");
tareas = agregarTarea(tareas, "Practicar arreglos");
console.log("\n1. LISTADO");
console.table(listarTareas(tareas));

console.log("\n2. BUSCAR ID 2");
console.table([buscarTareaPorId(tareas, 2)]);

tareas = actualizarEstadoTarea(tareas, 1, "completada");
console.log("\n3. TAREAS ACTUALIZADAS");
console.table(tareas);

console.log("\n4. TAREAS PENDIENTES");
console.table(filtrarPorEstado(tareas, "pendiente"));

console.log("\n5. RESUMEN");
console.table([obtenerResumen(tareas)]);

console.log("\n6. COMPROBACIONES");
console.log("¿Hay pendientes?", hayTareasPendientes(tareas));
console.log("¿Todas completadas?", estanTodasCompletadas(tareas));

console.log("\n7. ORDEN ALFABÉTICO");
console.table(ordenarTareasPorTitulo(tareas));
console.log("Títulos:", obtenerTitulos(tareas));

tareas = eliminarTarea(tareas, 2);
console.log("\n8. DESPUÉS DE ELIMINAR ID 2");
console.table(tareas);
