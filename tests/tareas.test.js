import test from "node:test";
import assert from "node:assert/strict";
import {
    agregarTarea, listarTareas, buscarTareaPorId, actualizarEstadoTarea,
    eliminarTarea, filtrarPorEstado, obtenerResumen, hayTareasPendientes,
    estanTodasCompletadas, ordenarTareasPorTitulo, obtenerTitulos
} from "../src/tareas.js";

const datos = [
    { id: 1, titulo: "Estudiar JavaScript", estado: "pendiente" },
    { id: 2, titulo: "Entregar actividad", estado: "en_progreso" },
    { id: 3, titulo: "Organizar apuntes", estado: "completada" }
];

test("CP-01 agrega tarea pendiente con ID único", () => {
    const r = agregarTarea(datos, "Practicar");
    assert.deepEqual(r[3], { id: 4, titulo: "Practicar", estado: "pendiente" });
    assert.equal(datos.length, 3);
});
test("CP-02 rechaza título vacío o espacios", () => {
    assert.throws(() => agregarTarea(datos, "   "));
});
test("CP-03 lista arreglo vacío", () => { assert.deepEqual(listarTareas([]), []); });
test("CP-04 ID inexistente devuelve null", () => { assert.equal(buscarTareaPorId(datos, 999), null); });
test("CP-05 actualiza sin modificar original", () => {
    const r = actualizarEstadoTarea(datos, 1, "completada");
    assert.equal(r[0].estado, "completada");
    assert.equal(datos[0].estado, "pendiente");
});
test("CP-06 rechaza estado inválido", () => {
    assert.throws(() => actualizarEstadoTarea(datos, 1, "cancelada"));
});
test("CP-07 elimina por ID", () => {
    const r = eliminarTarea(datos, 2);
    assert.equal(r.some(t => t.id === 2), false);
    assert.equal(datos.length, 3);
});
test("CP-08 filtra pendientes", () => {
    assert.deepEqual(filtrarPorEstado(datos, "pendiente"), [datos[0]]);
});
test("CP-09 resumen incluye los tres estados", () => {
    assert.deepEqual(obtenerResumen(datos), { pendiente: 1, en_progreso: 1, completada: 1 });
});
test("CP-10 some detecta pendientes", () => {
    assert.equal(hayTareasPendientes(datos), true);
    assert.equal(hayTareasPendientes([]), false);
});
test("CP-11 every con arreglo vacío devuelve false", () => {
    assert.equal(estanTodasCompletadas([]), false);
});
test("CP-12 ordena sin modificar original", () => {
    const r = ordenarTareasPorTitulo(datos);
    assert.deepEqual(r.map(t => t.titulo), ["Entregar actividad", "Estudiar JavaScript", "Organizar apuntes"]);
    assert.equal(datos[0].titulo, "Estudiar JavaScript");
});
test("CP-13 obtiene títulos en el orden original", () => {
    assert.deepEqual(obtenerTitulos(datos), ["Estudiar JavaScript", "Entregar actividad", "Organizar apuntes"]);
});
test("actualizar rechaza ID inexistente", () => {
    assert.throws(() => actualizarEstadoTarea(datos, 999, "completada"));
});
test("filtrar rechaza estado inválido", () => {
    assert.throws(() => filtrarPorEstado(datos, "cancelada"));
});
test("every devuelve true cuando todas están completadas", () => {
    const todas = [{id:1,titulo:"A",estado:"completada"}];
    assert.equal(estanTodasCompletadas(todas), true);
});
