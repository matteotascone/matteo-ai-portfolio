// A single sample record. No network, persistence or real messages.
(() => {
  const it = document.documentElement.lang === 'it';
  const byId = id => document.getElementById(id);
  const owner = byId('owner');
  const delay = byId('delay');
  const action = byId('accept');
  const result = byId('result');
  const feedback = byId('feedback');
  const states = it ? ['Nuova', 'In carico', 'Risposta registrata']
    : ['New', 'In progress', 'Reply logged'];
  const actions = it ? ['Prendi in carico', 'Registra risposta', 'Nuova prova']
    : ['Take ownership', 'Log a reply', 'New test'];
  let stage = 0;
  let duplicates = 0;

  function render() {
    // Switching the rule mid-exercise would change an existing commitment.
    owner.disabled = delay.disabled = stage > 0;
    action.textContent = actions[stage];
    const due = stage === 2
      ? (it ? 'Scadenza iniziale' : 'Original deadline')
      : (it ? 'Da contattare entro le' : 'Contact by');
    result.textContent = [states[stage], owner.value, due + ' ' + (15 + Number(delay.value)) + ':00'].join(' · ');
    const notes = [];
    if (duplicates) {
      notes.push((it ? 'Duplicati riconosciuti' : 'Duplicates detected') + ' (' + duplicates + '). ' +
        (it ? 'Stesso contatto e stessa richiesta. Rimane una sola scheda, senza un secondo richiamo.'
          : 'Same contact and request. Keep one record and one follow-up.'));
    }
    if (stage === 1) notes.push(it ? 'Il team vede chi se ne occupa. Dopo il contatto, registra la risposta.'
      : 'The team can see who owns this. Log the reply after making contact.');
    if (stage === 2) notes.push(it ? 'Al cambio turno la richiesta risulta gestita. Nessun messaggio inviato.'
      : 'The next shift sees a completed enquiry. No message was sent.');
    feedback.textContent = notes.join(' ');
  }

  function reset() {
    stage = duplicates = 0;
    owner.selectedIndex = delay.selectedIndex = 0;
    render();
  }

  action.addEventListener('click', () => {
    if (stage === 2) return reset();
    stage++;
    render();
  });
  byId('duplicate').addEventListener('click', () => {
    duplicates++;
    render();
  });
  byId('reset').addEventListener('click', reset);
  owner.addEventListener('change', render);
  delay.addEventListener('change', render);
  render();
})();
