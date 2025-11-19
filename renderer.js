window.addEventListener('DOMContentLoaded', async () => {
  const msgEl = document.getElementById('msg');
  const versionsEl = document.getElementById('versions');
  try {
    const v = window.versions;
    if (v) {
      if (versionsEl) {
        versionsEl.textContent = `Chrome v${v.chrome()} • Node v${v.node()} • Electron v${v.electron()}`;
      }
      const pong = await v.ping();
      msgEl.textContent = 'Respuesta: ' + pong;
    } else {
      msgEl.textContent = 'API de versiones no disponible';
    }
  } catch (e) {
    msgEl.textContent = 'Error: ' + e.message;
  }
});
