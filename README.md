# Gestor de tareas - Módulo II

## Objetivo
Aplicación de consola para administrar tareas y consultar estadísticas.

## Requisitos
Node.js 20 o superior. No requiere instalar dependencias.

## Archivos
- `src/tareas.js`: funciones de administración.
- `src/main.js`: demostración en consola.
- `tests/tareas.test.js`: pruebas automatizadas.
- `package.json`: configuración del proyecto.

## Ejecutar
Desde la carpeta principal:
```bash
node src/main.js
```
También: `npm start`

## Ejecutar pruebas
```bash
node --test
```
También: `npm test`

## Estados permitidos
`pendiente`, `en_progreso`, `completada`.

## Decisiones
Se utilizan spread, map, filter, find, reduce, some, every y sort. Las funciones que cambian la colección devuelven arreglos nuevos para conservar el arreglo original.
