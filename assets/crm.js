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
  const actions = it ? ['Prendi in carico', 'Segna come già risposto', 'Nuova prova']
    : ['Take ownership', 'Mark as replied', 'New test'];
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
    const duplicate = byId('duplicate');
    duplicate.style.display = stage === 1 && !duplicates ? '' : 'none';
    duplicate.textContent = it ? 'Opzionale · Il cliente scrive di nuovo' : 'Optional · Customer writes again';
    const notes = [];
    if (stage === 0) notes.push(it ? 'Scegli chi deve rispondere e la scadenza, poi prendi in carico la richiesta.' : 'Choose an owner and deadline, then take ownership.');
    if (stage === 1) {
      if (duplicates) notes.push(it ? 'Il cliente ha ripetuto la stessa richiesta. Il CRM la collega alla scheda #104. Basta una risposta.' : 'The repeated enquiry is linked to #104. Only one reply is needed.');
      notes.push(it ? 'Immagina di aver risposto al telefono chiedendo la data della riunione. Aggiorna la scheda per evitare che il turno successivo richiami il cliente.' : 'Imagine you called to ask for the meeting date. Update the record so the next shift knows not to call again.');
    }
    if (stage === 2) notes.push(it ? 'Turno successivo · Cliente già contattato. In attesa della data della riunione. Non richiamare. La demo ha aggiornato solo la scheda, senza inviare messaggi.' : 'Next shift · Customer already contacted. Waiting for the meeting date. No further call needed. Only this record changed. No message was sent.');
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
