'use strict';

const categories = ['Bocinas', 'Audífonos', 'Celulares', 'Micrófonos', 'Consolas', 'Herramientas', 'Electrónica'];
const examples = [
  ['Bocina Bluetooth Pulse 20', 0, 899, 12, 'Bocina portátil con conexión Bluetooth.'],
  ['Audífonos inalámbricos Bass X', 1, 749, 16, 'Diadema ajustable y controles integrados.'],
  ['Celular Nova 128 GB', 2, 3499, 6, 'Celular con pantalla de 6.5 pulgadas y 128 GB.'],
  ['Micrófono inalámbrico Voz Pro', 3, 1299, 10, 'Micrófono de mano para karaoke y eventos.'],
  ['Consola GameBox 1 TB', 4, 8499, 4, 'Consola de videojuegos con un control incluido.'],
  ['Taladro inalámbrico Torque 20 V', 5, 1599, 8, 'Taladro con batería recargable para proyectos en casa.'],
  ['Adaptador USB-C Hub 6 en 1', 6, 549, 14, 'Conecta pantalla y accesorios desde un puerto USB-C.'],
  ['Audífonos Bluetooth Air Mini', 1, 499, 20, 'Audífonos compactos con estuche de carga.']
].map(([name, category, price, stock, description], index) => ({
  id: 'demo-' + index, name, category: categories[category], cents: price * 100, stock, description,
  image: 'assets/product-' + index + '.webp'
}));

const $ = id => document.getElementById(id);
const money = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });
const m = cents => money.format(cents / 100);
const catalogKey = 'electroshop.catalog.v1';
const shippingKey = 'electroshop.shipping.v1';
const defaultShipping = 14900;
const cartKey = 'electroshop.cart.v1';
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
let shipping = read(shippingKey, defaultShipping);
let catalog = read(catalogKey, examples);
let cart = read(cartKey, {});
let category = '';
let editing = null;
let photo = '';
let photoRequest = 0;
let noticeTimer;

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function button(label, action, className) {
  const node = element('button', label, className);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
}

function notice(message) {
  $('notice').textContent = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => $('notice').textContent = '', 3000);
}

function normalize(value) {
  return value.toLocaleLowerCase('es-MX').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function renderShop() {
  for (const control of $('categories').children) {
    control.setAttribute('aria-pressed', String(control.dataset.category === category));
  }
  $('catalog-title').textContent = category || 'Explora el catálogo';
  const query = normalize($('search').value.trim());
  const shown = catalog.filter(product => (!category || product.category === category) &&
    normalize([product.name, product.category, product.description].join(' ')).includes(query));
  if ($('sort').value === 'low') shown.sort((a, b) => a.cents - b.cents);
  if ($('sort').value === 'high') shown.sort((a, b) => b.cents - a.cents);
  if ($('sort').value === 'name') shown.sort((a, b) => a.name.localeCompare(b.name, 'es-MX'));
  $('results').textContent = shown.length === 1 ? '1 producto' : shown.length + ' productos';
  const cards = shown.map(product => {
    const card = element('article', undefined, 'card');
    const img = element('img');
    img.src = product.image || 'assets/placeholder.webp';
    img.alt = '';
    img.loading = 'lazy';
    img.onerror = () => {
      img.onerror = null;
      img.src = 'assets/placeholder.webp';
    };
    const content = element('div', undefined, 'card-content');
    const add = button(product.stock ? 'Agregar al carrito' : 'Agotado', () => changeCart(product.id, 1), 'primary');
    add.disabled = product.stock === 0;
    content.append(element('small', product.category), element('h3', product.name),
      element('p', product.description, 'muted'), element('p', m(product.cents), 'price'),
      element('small', product.stock ? product.stock + ' disponibles' : 'Sin existencias'), add);
    card.append(img, content);
    return card;
  });
  $('products').replaceChildren(...(cards.length ? cards : [element('p', 'No encontramos productos con esos filtros.', 'empty')]));
}

function reconcileCart() {
  cart = Object.fromEntries(catalog.filter(product => product.stock && Number.isInteger(cart[product.id]) && cart[product.id] > 0)
    .map(product => [product.id, Math.min(cart[product.id], product.stock)]));
}

function renderCart() {
  let total = 0;
  let count = 0;
  const rows = [];
  for (const product of catalog) {
    const quantity = cart[product.id];
    if (!quantity) continue;
    count += quantity;
    total += product.cents * quantity;
    const row = element('div', undefined, 'row');
    const info = element('div', undefined, 'row-info');
    info.append(element('strong', product.name), element('div', m(product.cents) + ' por unidad', 'muted'));
    const controls = element('div', undefined, 'actions');
    const minus = button('−', () => changeCart(product.id, -1));
    minus.setAttribute('aria-label', 'Restar una unidad de ' + product.name);
    const plus = button('+', () => changeCart(product.id, 1));
    plus.setAttribute('aria-label', 'Sumar una unidad de ' + product.name);
    plus.disabled = quantity >= product.stock;
    controls.append(minus, element('span', String(quantity)), plus,
      button('Quitar', () => changeCart(product.id, -quantity), 'danger'));
    row.append(info, controls);
    rows.push(row);
  }
  $('count').textContent = count;
  const shippingCost = count ? shipping : 0;
  $('subtotal').textContent = 'Productos · ' + m(total);
  $('shipping-line').textContent = 'Envío nacional · ' + m(shippingCost);
  $('total').textContent = 'Total · ' + m(total + shippingCost) + ' MXN';
  $('start-order').disabled = !count;
  $('confirm-order').disabled = !count;
  $('order-breakdown').textContent = m(total) + ' en productos + ' + m(shippingCost) +
    ' de envío = ' + m(total + shippingCost) + ' MXN';
  $('cart-items').replaceChildren(...(rows.length ? rows : [element('p', 'Tu carrito está vacío.')]));
}

function changeCart(id, delta) {
  const product = catalog.find(item => item.id === id);
  const quantity = (cart[id] || 0) + delta;
  if (quantity > product.stock) return notice('Ya agregaste todas las unidades disponibles.');
  const updated = { ...cart };
  if (quantity > 0) updated[id] = quantity;
  else delete updated[id];
  try { localStorage.setItem(cartKey, JSON.stringify(updated)); }
  catch { return alert('El navegador no pudo guardar el carrito.'); }
  cart = updated;
  renderCart();
  if (!$('cart').open && delta > 0) notice('Producto agregado al carrito.');
}

function feedback(message) {
  $('admin-feedback').textContent = message;
}

function previewPhoto() {
  $('image-preview').hidden = !photo;
  $('remove-photo').hidden = !photo;
  if (photo) $('image-preview').src = photo;
  else $('image-preview').removeAttribute('src');
}

function edit(product) {
  photoRequest++;
  $('save-product').disabled = false;
  $('editor').reset();
  editing = product?.id ?? null;
  photo = product?.image ?? '';
  $('editor-title').textContent = product ? 'Editar producto' : 'Agregar producto';
  $('product-name').value = product?.name ?? '';
  $('product-category').value = product?.category ?? categories[0];
  $('product-price').value = product ? product.cents / 100 : '';
  $('product-stock').value = product?.stock ?? '';
  $('product-description').value = product?.description ?? '';
  previewPhoto();
}

function saveCatalog(next) {
  try { localStorage.setItem(catalogKey, JSON.stringify(next)); }
  catch {
    feedback('No se pudo guardar el catálogo. Libera espacio o usa fotos más pequeñas e inténtalo de nuevo.');
    return false;
  }
  catalog = next;
  reconcileCart();
  renderShop();
  renderCart();
  renderAdmin();
  return true;
}

function renderAdmin() {
  const rows = catalog.map(product => {
    const row = element('div', undefined, 'row');
    const info = element('div', undefined, 'row-info');
    info.append(element('strong', product.name), element('div', m(product.cents) + ' · ' + product.stock + ' en inventario', 'muted'));
    const actions = element('div', undefined, 'actions');
    actions.append(button('Editar', () => {
      edit(product);
      feedback('');
      $('product-name').focus();
    }), button('Eliminar', () => {
      if (!confirm('¿Eliminar «' + product.name + '» del catálogo?')) return;
      if (saveCatalog(catalog.filter(item => item.id !== product.id))) {
        if (editing === product.id) edit();
        feedback('Producto eliminado.');
      }
    }, 'danger'));
    row.append(info, actions);
    return row;
  });
  $('admin-list').replaceChildren(...(rows.length ? rows : [element('p', 'El catálogo está vacío.')]));
}

$('editor').addEventListener('submit', event => {
  event.preventDefault();
  const name = $('product-name').value.trim();
  if (!name) return feedback('Escribe el nombre del producto.');
  const product = {
    id: editing || 'item-' + Date.now() + '-' + Math.random().toString(36).slice(2),
    name, category: $('product-category').value,
    cents: Math.round(Number($('product-price').value) * 100),
    stock: Number($('product-stock').value),
    description: $('product-description').value.trim(), image: photo
  };
  const next = editing ? catalog.map(item => item.id === editing ? product : item) : [...catalog, product];
  if (saveCatalog(next)) {
    edit();
    feedback('Producto guardado.');
  }
});

$('product-image').addEventListener('change', async event => {
  const request = ++photoRequest;
  const file = event.target.files[0];
  $('save-product').disabled = Boolean(file);
  if (!file) return;
  const url = URL.createObjectURL(file);
  try {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 20 * 1024 * 1024) throw Error();
    const img = new Image();
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = url;
    });
    if (request !== photoRequest) return;
    const canvas = document.createElement('canvas');
    const scale = Math.min(1, 640 / Math.max(img.naturalWidth, img.naturalHeight));
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    const context = canvas.getContext('2d');
    context.fillStyle = 'white';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, 0, 0, canvas.width, canvas.height);
    photo = canvas.toDataURL('image/jpeg', .8);
    previewPhoto();
    feedback('');
  } catch {
    if (request === photoRequest) {
      event.target.value = '';
      feedback('Elige una foto JPG, PNG o WebP válida de hasta 20 MB.');
    }
  } finally {
    URL.revokeObjectURL(url);
    if (request === photoRequest) $('save-product').disabled = false;
  }
});

$('remove-photo').onclick = () => {
  photoRequest++;
  $('save-product').disabled = false;
  photo = '';
  $('product-image').value = '';
  previewPhoto();
};
$('new-product').onclick = () => { edit(); feedback(''); };
$('open-admin').onclick = () => { $('shipping-price').value = shipping / 100; edit(); feedback(''); renderAdmin(); $('admin').showModal(); };
const states = ['Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche', 'Chiapas',
  'Chihuahua', 'Ciudad de México', 'Coahuila', 'Colima', 'Durango', 'Estado de México',
  'Guanajuato', 'Guerrero', 'Hidalgo', 'Jalisco', 'Michoacán', 'Morelos', 'Nayarit',
  'Nuevo León', 'Oaxaca', 'Puebla', 'Querétaro', 'Quintana Roo', 'San Luis Potosí',
  'Sinaloa', 'Sonora', 'Tabasco', 'Tamaulipas', 'Tlaxcala', 'Veracruz', 'Yucatán', 'Zacatecas'];
for (const state of states) $('order-state').append(element('option', state));

$('shipping-form').onsubmit = event => {
  event.preventDefault();
  const cents = Math.round(Number($('shipping-price').value) * 100);
  try { localStorage.setItem(shippingKey, JSON.stringify(cents)); }
  catch { return feedback('El navegador no pudo guardar la tarifa.'); }
  shipping = cents;
  renderCart();
  feedback('Tarifa de envío guardada.');
};
$('start-order').onclick = () => {
  $('cart').close();
  $('order-form').hidden = false;
  $('order-result').hidden = true;
  $('order').showModal();
};
$('back-cart').onclick = () => {
  $('order').close();
  $('cart').showModal();
};
$('order').addEventListener('close', () => {
  $('order-form').reset();
  $('order-result').replaceChildren();
});

$('open-cart').onclick = () => { renderCart(); $('cart').showModal(); };
document.querySelectorAll('[data-close]').forEach(control => {
  control.onclick = () => control.closest('dialog').close();
});

$('export').onclick = () => {
  const url = URL.createObjectURL(new Blob([JSON.stringify({ version: 1, products: catalog }, null, 2)],
    { type: 'application/json' }));
  const link = element('a');
  link.href = url;
  link.download = 'ElectroShop-catalogo.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
};
$('import').onclick = () => $('backup').click();

function validProduct(product) {
  return product && typeof product.id === 'string' && /^(demo-|item-)[a-z0-9-]+$/.test(product.id) &&
    typeof product.name === 'string' && product.name.trim() && product.name.length <= 90 &&
    categories.includes(product.category) && Number.isInteger(product.cents) &&
    product.cents >= 0 && product.cents <= 999999900 &&
    Number.isInteger(product.stock) && product.stock >= 0 && product.stock <= 999999 &&
    typeof product.description === 'string' && product.description.length <= 240 &&
    typeof product.image === 'string' &&
    (!product.image || /^(assets\/product-[0-7]\.webp|data:image\/jpeg;base64,[a-z0-9+/=]+)$/i.test(product.image));
}
$('backup').onchange = async event => {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  try {
    if (file.size > 12 * 1024 * 1024) throw Error();
    const data = JSON.parse(await file.text());
    if (data.version !== 1 || !Array.isArray(data.products) || !data.products.every(validProduct) ||
      new Set(data.products.map(product => product.id)).size !== data.products.length) throw Error();
    if (confirm('¿Reemplazar el catálogo actual por el de este respaldo?') && saveCatalog(data.products)) {
      edit();
      feedback('Respaldo restaurado.');
    }
  } catch { feedback('El archivo no es un respaldo válido de ElectroShop.'); }
};

$('explore').onclick = () => $('catalog').scrollIntoView({ behavior: 'smooth' });
$('home').onclick = event => {
  event.preventDefault();
  category = '';
  $('search').value = '';
  $('sort').value = '';
  renderShop();
  window.scrollTo({ top: 0 });
};
$('search').addEventListener('input', () => { category = ''; renderShop(); });
$('sort').addEventListener('change', renderShop);
for (const name of ['', ...categories]) {
  const control = button(name || 'Todos', () => {
    category = name;
    $('search').value = '';
    renderShop();
    $('catalog').scrollIntoView({ behavior: 'smooth' });
  });
  control.dataset.category = name;
  $('categories').append(control);
}
for (const name of categories) $('product-category').append(element('option', name));
window.addEventListener('storage', event => {
  if (event.key === shippingKey || event.key === null) {
    shipping = read(shippingKey, defaultShipping);
    $('shipping-price').value = shipping / 100;
    renderCart();
  }
  if (event.key !== catalogKey && event.key !== cartKey && event.key !== null) return;
  catalog = read(catalogKey, examples);
  cart = read(cartKey, {});
  reconcileCart();
  renderShop();
  renderCart();
  renderAdmin();
  if (editing && !catalog.some(item => item.id === editing)) {
    edit();
    feedback('El producto que estabas editando se eliminó en otra pestaña.');
  }
});
reconcileCart();
renderShop();
renderCart();
