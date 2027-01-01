// Provides PDF download and voice input when the app runs outside Claude.
(() => {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  if (window.claude) return;
  const downloads = {
    async save({ filename, data }) {
      const url = URL.createObjectURL(data), a = document.createElement('a');
      a.href = url; a.download = filename; document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    }
  };
  function dictation() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return null;
    let rec = null, onFinal = () => {}, onState = () => {};
    return {
      onFinal: f => { onFinal = f; },
      onState: f => { onState = f; },
      stop: () => { if (rec) rec.stop(); },
      start: () => new Promise((ok, fail) => {
        rec = new SR();
        rec.lang = 'bn-BD';
        rec.onstart = () => ok();
        rec.onresult = e => {
          for (let i = e.resultIndex; i < e.results.length; i++)
            if (e.results[i].isFinal) onFinal({ text: e.results[i][0].transcript });
        };
        rec.onerror = e => fail(e);
        rec.onend = () => onState({ state: 'idle' });
        try { rec.start(); } catch (e) { fail(e); }
      })
    };
  }
  window.claude = { use: async n => n === 'downloads' ? downloads : n === 'dictation' ? dictation() : null };
})();
