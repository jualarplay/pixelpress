// Puente seguro entre Electron y la web.
// Por ahora no exponemos nada nativo, pero lo dejamos listo
// por si luego quieres integrar diálogos nativos de "Guardar como...".
const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('pixelPress', {
  version: '2.0.0',
  platform: process.platform
});