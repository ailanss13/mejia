'use strict';
const sectionsKey = 'electroshop.apartados.v1';
let sections = read(sectionsKey, window.apartados);
if (sections[1][0] === 'Preferencias del pedido' && sections[1][1] === '¿Tienes alguna preferencia de color, modelo o presentación?') {
  sections[1] = window.apartados[1];
}
let pending = false;
let ref;
let live = false;
const modeReady = location.protocol.startsWith('http') ?
  fetch('./api/estado').then(r => r.json()).then(data => { live = data.telegram === true; }).catch(() => {}) :
  Promise.resolve();

function labeled(container, title, control) {
  const label = element('label', title, 'wide');
  label.append(control);
  container.append(label);
}
function settingsEditor() {
  $('section-settings').replaceChildren();
  sections.forEach(([name, hint, required], i) => {
    const group = element('fieldset', undefined, 'fields');
    group.append(element('legend', 'Apartado ' + (i + 1)));
    const title = element('input');
    title.value = name;
    title.required = true;
    title.maxLength = 70;
    title.pattern = '.*\\S.*';
    const help = element('textarea');
    help.value = hint;
    help.maxLength = 300;
    const check = element('input');
    check.type = 'checkbox';
    check.style.width = 'auto';
    check.checked = required;
    labeled(group, 'Título', title);
    labeled(group, 'Texto que verá el cliente', help);
    labeled(group, 'Respuesta obligatoria ', check);
    $('section-settings').append(group);
  });
}
settingsEditor();
$('section-editor').onsubmit = e => {
  e.preventDefault();
  const updated = [...$('section-settings').children].map(group => {
    const [title, hint, check] = group.querySelectorAll('input,textarea');
    return [title.value.trim(), hint.value.trim(), check.checked];
  });
  try { localStorage.setItem(sectionsKey, JSON.stringify(updated)); }
  catch { $('settings-status').textContent = 'No se pudieron guardar los cambios.'; return; }
  sections = updated;
  $('settings-status').textContent = 'Apartados guardados en este navegador.';
};
$('publish-settings').onclick = () => {
  const url = URL.createObjectURL(new Blob(['window.apartados = ', JSON.stringify(sections), ';']));
  const a = element('a');
  a.href = url;
  a.download = 'apartados.js';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
};
function deliveryPeriod(title, hint, required) {
  const group = element('fieldset', undefined, 'wide delivery-period');
  group.append(element('legend', title + (required ? ' *' : '')), element('p', hint, 'muted'));
  const row = element('div', undefined, 'period-selects');
  for (const [id, label, first, last] of [
    ['delivery-month', 'Mes', 1, 12],
    ['delivery-year', 'Año', 26, 34]
  ]) {
    const select = element('select');
    select.id = id;
    select.required = required;
    select.append(new Option('Selecciona', ''));
    for (let n = first; n <= last; n++) {
      const value = String(n).padStart(2, '0');
      select.append(new Option(value, value));
    }
    labeled(row, label, select);
  }
  group.append(row);
  return group;
}
function showShipping() {
  $('instructions').hidden = true;
  $('order-form').hidden = false;
  $('order-title').hidden = false;
  $('order-title').textContent = 'Envío a domicilio';
  $('order-form').previousElementSibling.hidden = false;
}
$('back-shipping').onclick = showShipping;
$('order').addEventListener('close', () => {
  showShipping();
  $('questions').replaceChildren();
  $('send-status').textContent = '';
  ref = null;
});
$('order-form').onsubmit = async e => {
  e.preventDefault();
  await modeReady;
  if (!$('order').open) return;
  if (!ref) {
    ref = 'ES-' + Array.from(crypto.getRandomValues(new Uint8Array(5)), n => n.toString(16).padStart(2,'0')).join('').toUpperCase();
    sections.forEach(([name,hint,required],i) => {
      if (i === 1) {
        $('questions').append(deliveryPeriod(name, hint, required));
        return;
      }
      const label = element('label', name + (required ? ' *' : ''), 'wide');
      const help = element('p', hint, 'muted');
      help.id = 'question-help-' + i;
      const numeric = i === 0 || i === 2;
      const field = element(numeric ? 'input' : 'textarea');
      field.required = required;
      if (numeric) {
        field.type = 'text';
        field.inputMode = 'numeric';
        field.pattern = '[1-9]+';
        field.style.width = '100%';
        field.style.maxWidth = '240px';
        field.addEventListener('input', () => {
          field.value = field.value.replace(/[^1-9]/g, '');
        });
      } else {
        field.maxLength = 300;
      }
      field.setAttribute('aria-describedby', help.id);
      field.dataset.title = name;
      label.append(help, field);
      $('questions').append(label);
    });
  }
  $('order-title').textContent = 'Instrucciones de entrega';
  $('order-form').hidden = true;
  $('order-form').previousElementSibling.hidden = true;
  $('instructions').hidden = false;
  $('instructions-total').textContent = $('order-breakdown').textContent;
  $('delivery-mode').textContent = live ? 'ElectroShop recibirá tus instrucciones' : 'Prueba local. Puedes continuar sin enviar datos ni realizar un pago.';
  $('questions').querySelector('[data-title]')?.focus();
};
$('order').addEventListener('cancel', e => { if (pending) e.preventDefault(); });
$('instructions').onsubmit = async e => {
  e.preventDefault();
  if (pending) return;
  const answers = [...$('questions').querySelectorAll('[data-title]')];
  for (const field of answers) {
    if (field.required && !field.value.trim()) { field.value = ''; field.reportValidity(); return; }
  }
  const month = $('delivery-month');
  const year = $('delivery-year');
  if (Boolean(month.value) !== Boolean(year.value)) {
    const missing = month.value ? year : month;
    missing.setCustomValidity('Selecciona el mes y el año de entrega.');
    missing.reportValidity();
    missing.setCustomValidity('');
    return;
  }
  const period = month.value ? month.value + '/20' + year.value : '';
  const details = answers.map(f => [f.dataset.title, f.value.trim()]);
  details.splice(1, 0, ['Mes y año de entrega solicitados', period]);
  pending = true;
  const controls = [$('finish'), $('back-shipping'), $('order').querySelector('[data-close]')];
  controls.forEach(c => c.disabled = true);
  const delay = new Promise(resolve => setTimeout(resolve, 5000));
  const result = $('order-result');
  $('instructions').hidden = true;
  $('order-title').hidden = true;
  const progress = element('p', 'Procesando…', 'order-progress');
  result.replaceChildren(progress);
  result.hidden = false;
  try {
    if (live) {
      const products = catalog.filter(p => cart[p.id]).map(p => cart[p.id] + ' × ' + p.name).join(', ');
      const response = await fetch('./api/instrucciones', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({
        ref, products, total:$('order-breakdown').textContent,
        destination:Object.fromEntries(new FormData($('order-form'))),
        answers:details
      })});
      if (!response.ok || !(await response.json()).sent) throw Error();
    }
    await delay;
    const mark = element('span', '✓', 'success-mark');
    mark.setAttribute('aria-hidden', 'true');
    const heading = element('h3', undefined, 'success-heading');
    heading.append(mark, 'Tu pedido se realizó con éxito');
    $('order-title').textContent = 'Pedido completado';
    result.replaceChildren(heading, element('p', 'Folio ' + ref), element('p', 'Muchas gracias'));
    $('order-result').hidden = false;
  } catch {
    result.hidden = true;
    $('instructions').hidden = false;
    $('order-title').hidden = false;
    $('send-status').textContent = 'No se pudo confirmar el envío. Conservamos tus respuestas para que puedas reintentar.'; }
  finally { pending = false; controls.forEach(c => c.disabled = false); }
};
