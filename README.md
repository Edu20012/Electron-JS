# Primera Aplicación Electron

Siguiendo el tutorial oficial: https://www.electronjs.org/docs/latest/tutorial/tutorial-first-app

## Archivos principales

- `main.js`: Proceso principal. Crea la ventana y maneja eventos del ciclo de vida.
- `preload.js`: Expone API segura al contexto de la página (aislamiento activado).
- `index.html`: Interfaz mínima.
- `renderer.js`: Lógica del proceso de renderizado; utiliza la API expuesta en `preload.js`.
- `package.json`: Configura scripts y dependencias.

## Requisitos

- Node.js instalado (recomendado >= 18).

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm start
```

## Explicación de seguridad

Se usa `contextIsolation: true`, `nodeIntegration: false` y un script de `preload` para reducir superficie de ataque. La comunicación se hace mediante `ipcMain.handle` y `ipcRenderer.invoke`.

## Flujo IPC de ejemplo

1. `renderer.js` llama `window.versions.ping()`.
2. `preload.js` reenvía la llamada a `ipcRenderer.invoke('ping')`.
3. `main.js` tiene `ipcMain.handle('ping', ...)` y devuelve `'pong'`.
4. Respuesta mostrada en la página.

## Empaquetado (Electron Forge)

Genera instaladores/artefactos:

```bash
npm run make
```

Salida (Windows): los artefactos quedan en `out/make/`.
Por ejemplo, el instalador `.exe` (Squirrel) aparece en:

```
d:\Octavo Semestre\PROGRAMACION PARA INTERNET\Tareas\Tarea 10\out\make\
```

## Próximos pasos sugeridos

- Añadir iconos de app e instalador.
- Implementar más canales IPC para lógica de negocio.
- Añadir pruebas (Jest + Spectron/Playwright).
