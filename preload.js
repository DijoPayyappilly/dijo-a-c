const { ipcRenderer } = require('electron');
for (const name of ['alert', 'confirm']) {
  const original = window[name].bind(window);
  window[name] = (message) => {
    const result = original(message);
    ipcRenderer.send('refocus');
    return result;
  };
}
