
// =====================================================================
// main.js – The Byte Café
// Team: Partner A Moses Ochieng Oketch  Partner B Fred Karani
//
// Loaded with <script type="module">, so it runs after the HTML is parsed.
// =====================================================================

import {
  formatPrice, greeting, isOpen, filterByCategory, searchItems,
  orderTotal, countItems, addToOrder, removeFromOrder,
} from './logic.js';

console.log('main.js is running');

// ---------------------------------------------------------------------
// PART 3 – DOM basics: select elements and change their content
// ---------------------------------------------------------------------

const now = new Date();

// Show the current year in the footer.
document.querySelector('#year').textContent = now.getFullYear();

// Greet the visitor according to their local hour.
document.querySelector('#greeting').textContent = `${greeting(now.getHours())}!`;

// Show whether the café is open and add the matching CSS status class.
const openStatus = document.querySelector('#open-status');
if (isOpen(now.getDay(), now.getHours())) {
  openStatus.textContent = 'Open now';
  openStatus.classList.add('is-open');
} else {
  openStatus.textContent = 'Closed – see you soon';
  openStatus.classList.add('is-closed');
}

// ---------------------------------------------------------------------
// Application state: the data the page is drawn from
// ---------------------------------------------------------------------

let menu = [];                  // Part 8 loads the menu from JSON.
let category = 'all';          // The active filter button.
let searchText = '';           // Text currently entered in the search box.
let order = loadOrder();       // Restore the saved order when the page opens.

// ---------------------------------------------------------------------
// PART 4 – Render the menu: create one table row per item
// ---------------------------------------------------------------------

const menuBody = document.querySelector('#menu-body');
const menuStatus = document.querySelector('#menu-status');

// Create a safe table row for one menu item.
function createRow(item) {
  const tr = document.createElement('tr');

  const name = document.createElement('td');
  name.textContent = item.name;

  const description = document.createElement('td');
  description.textContent = item.description;

  const size = document.createElement('td');
  size.textContent = item.size;

  const price = document.createElement('td');
  price.textContent = item.price;
  price.classList.add('num');

  const action = document.createElement('td');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'add-btn';
  button.textContent = 'Add';
  button.dataset.id = item.id;
  button.setAttribute('aria-label', `Add ${item.name} to your order`);
  action.append(button);

  tr.append(name, description, size, price, action);
  return tr;
}

// Redraw the menu from its data and the current filter/search state.
function renderMenu() {
  const visible = searchItems(filterByCategory(menu, category), searchText);

  menuBody.replaceChildren();
  for (const item of visible) {
    menuBody.append(createRow(item));
  }

  if (visible.length === 0) {
    menuStatus.textContent = 'No items match your search.';
  } else {
    menuStatus.textContent = `Showing ${visible.length} of ${menu.length} items`;
  }
}

// ---------------------------------------------------------------------
// PART 5 – Events: filter buttons and the search box
// ---------------------------------------------------------------------

// Use one listener for all category buttons inside the filters container.
const filters = document.querySelector('.filters');

filters.addEventListener('click', (event) => {
  const button = event.target.closest('.filter');
  if (!button) return;

  category = button.dataset.category;
  for (const b of filters.querySelectorAll('.filter')) {
    b.classList.toggle('is-active', b === button);
  }
  renderMenu();
});

// Update the search state and redraw while the visitor types.
document.querySelector('#search').addEventListener('input', (event) => {
  searchText = event.target.value;
  renderMenu();
});

// ---------------------------------------------------------------------
// PART 6 – The order: event delegation + localStorage
// ---------------------------------------------------------------------

const orderList = document.querySelector('#order-list');
const orderEmpty = document.querySelector('#order-empty');

// One delegated listener handles every Add button, including newly rendered rows.
menuBody.addEventListener('click', (event) => {
  const button = event.target.closest('.add-btn');
  if (!button) return;

  const id = Number(button.dataset.id);
  const item = menu.find((m) => m.id === id);
  order = addToOrder(order, item);
  saveOrder();
  renderOrder();
});

// Draw the order safely and update its total and item-count badge.
function renderOrder() {
  orderList.replaceChildren();
  for (const line of order) {
    const li = document.createElement('li');
    li.innerHTML = `
      <span class="item-name"></span>
      <span class="qty">× ${line.qty}</span>
      <span class="line-price">${formatPrice(line.price * line.qty)}</span>
      <button type="button" class="remove-btn" data-id="${line.id}" aria-label="Remove item">×</button>`;
    li.querySelector('.item-name').textContent = line.name;
    li.querySelector('.remove-btn').setAttribute('aria-label', `Remove ${line.name}`);
    orderList.append(li);
  }

  orderEmpty.hidden = order.length > 0;
  document.querySelector('#order-total').textContent = formatPrice(orderTotal(order));
  document.querySelector('#order-count').textContent = countItems(order);
}

// Delegate Remove clicks because those buttons are recreated by renderOrder().
orderList.addEventListener('click', (event) => {
  const button = event.target.closest('.remove-btn');
  if (!button) return;

  order = removeFromOrder(order, Number(button.dataset.id));
  saveOrder();
  renderOrder();
});

// Clear the current order and persist the empty array.
document.querySelector('#clear-order').addEventListener('click', () => {
  order = [];
  saveOrder();
  renderOrder();
});

// Save the order as JSON because localStorage stores strings.
function saveOrder() {
  localStorage.setItem('byteCafeOrder', JSON.stringify(order));
}

// Restore the saved JSON, falling back to an empty order on first visit.
function loadOrder() {
  const saved = localStorage.getItem('byteCafeOrder');
  if (!saved) return [];
  try {
    return JSON.parse(saved);
  } catch (error) {
    console.warn('The saved order was not valid JSON; starting with an empty order.', error);
    return [];
  }
}

// ---------------------------------------------------------------------
// PART 7 – Form validation with the Constraint Validation API
// ---------------------------------------------------------------------

const form = document.querySelector('#booking-form');
const result = document.querySelector('#booking-result');

// Disable native bubbles so that our own accessible messages are displayed.
form.noValidate = true;

// Return the first validation message for a field, or an empty string.
function messageFor(input) {
  const v = input.validity;
  if (v.valueMissing) return 'Please fill in this field.';
  if (v.typeMismatch) return 'Please enter a valid email address.';
  if (v.tooShort) return `Please enter at least ${input.minLength} characters.`;
  if (v.rangeUnderflow || v.rangeOverflow) {
    return `Guests must be between ${input.min} and ${input.max}.`;
  }
  if (v.customError) return input.validationMessage;
  return '';
}

// Add the custom no-past-date rule and display the field's current error.
function checkField(input) {
  if (input.id === 'date') {
    let dateMessage = '';
    if (input.value) {
      const d = new Date();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const today = `${d.getFullYear()}-${month}-${day}`;
      dateMessage = input.value < today ? 'The date cannot be in the past.' : '';
    }
    input.setCustomValidity(dateMessage);
  }

  const message = messageFor(input);
  document.querySelector(`#${input.id}-error`).textContent = message;
  input.classList.toggle('is-invalid', message !== '');
  input.setAttribute('aria-invalid', message !== '');
  return message === '';
}

// Validate an input after the visitor leaves it, rather than interrupting typing.
const fields = form.querySelectorAll('input');
for (const input of fields) {
  input.addEventListener('blur', () => checkField(input));
}

// Keep the message character count up to date.
const messageBox = document.querySelector('#message');
messageBox.addEventListener('input', () => {
  const count = messageBox.value.length;
  document.querySelector('#message-count').textContent = `${count} / 200 characters`;
});

// Validate all fields on submit and show a confirmation without reloading.
form.addEventListener('submit', (event) => {
  event.preventDefault();

  let allValid = true;
  for (const input of fields) {
    if (!checkField(input)) allValid = false;
  }
  if (!allValid) {
    form.querySelector('.is-invalid').focus();
    result.textContent = '';
    return;
  }

  const data = Object.fromEntries(new FormData(form));
  result.textContent =
    `Thank you, ${data.name}! Your table for ${data.guests} on ${data.date} is requested.`;
  form.reset();
  document.querySelector('#message-count').textContent = '0 / 200 characters';
});

// ---------------------------------------------------------------------
// PART 8 – Load the menu with fetch() and async/await
// ---------------------------------------------------------------------

// Load menu data from the JSON file and show clear loading/error states.
async function loadMenu() {
  menuStatus.textContent = 'Loading the menu…';
  menuStatus.classList.remove('is-error');
  try {
    const response = await fetch('data/menu.json');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    menu = await response.json();
    renderMenu();
  } catch (error) {
    console.error('Could not load the menu:', error);
    menuStatus.textContent = 'Sorry, the menu could not be loaded. Please try again.';
    menuStatus.classList.add('is-error');
  }
}

// Start by restoring the order, then request the menu asynchronously.
renderOrder();
loadMenu();

