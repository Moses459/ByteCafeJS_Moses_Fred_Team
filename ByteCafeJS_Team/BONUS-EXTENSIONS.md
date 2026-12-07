# Optional extension challenges – complete solutions

These are optional bonus tasks in the lab handout. They are kept separate from the required lab implementation so the core starter files remain close to the lecturer's instructions. Use Live Server and keep the browser console open while adding them.

## 1. Sort control (Name, Price low–high, Price high–low)

Add this state and control near the other state variables in `js/main.js`:

```js
let sortMode = 'default';

const sortSelect = document.createElement('select');
sortSelect.id = 'menu-sort';
sortSelect.setAttribute('aria-label', 'Sort menu');
for (const [value, label] of [
  ['default', 'Default order'],
  ['name', 'Name'],
  ['price-asc', 'Price: low to high'],
  ['price-desc', 'Price: high to low'],
]) {
  const option = document.createElement('option');
  option.value = value;
  option.textContent = label;
  sortSelect.append(option);
}
document.querySelector('.menu-tools').append(sortSelect);
sortSelect.addEventListener('change', () => {
  sortMode = sortSelect.value;
  renderMenu();
});
```

In `renderMenu()`, replace the `const visible = ...` line with:

```js
let visible = searchItems(filterByCategory(menu, category), searchText);
if (sortMode === 'name') {
  visible = visible.toSorted((a, b) => a.name.localeCompare(b.name));
} else if (sortMode === 'price-asc') {
  visible = visible.toSorted((a, b) => a.price - b.price);
} else if (sortMode === 'price-desc') {
  visible = visible.toSorted((a, b) => b.price - a.price);
}
```

`toSorted()` returns a new array and leaves the original menu data unchanged.

## 2. Quantity + and − buttons

Add this pure function to `js/logic.js`:

```js
export function decreaseQty(order, id) {
  return order.flatMap((line) => {
    if (line.id !== id) return [line];
    if (line.qty > 1) return [{ ...line, qty: line.qty - 1 }];
    return [];
  });
}
```

Import it at the top of `js/main.js`:

```js
import { decreaseQty } from './logic.js';
```

In `renderOrder()`, add the + and − buttons around the quantity display:

```js
li.innerHTML = `
  <span class="item-name"></span>
  <button type="button" class="qty-minus" data-id="${line.id}" aria-label="Decrease ${line.name}">−</button>
  <span class="qty">× ${line.qty}</span>
  <button type="button" class="qty-plus" data-id="${line.id}" aria-label="Increase ${line.name}">+</button>
  <span class="line-price">${formatPrice(line.price * line.qty)}</span>
  <button type="button" class="remove-btn" data-id="${line.id}" aria-label="Remove ${line.name}">×</button>`;
```

Replace the existing delegated `orderList` click listener with this version so Remove, + and − all work:

```js
orderList.addEventListener('click', (event) => {
  const button = event.target.closest('.remove-btn, .qty-plus, .qty-minus');
  if (!button) return;

  const id = Number(button.dataset.id);
  if (button.matches('.remove-btn')) {
    order = removeFromOrder(order, id);
  } else if (button.matches('.qty-plus')) {
    const item = menu.find((m) => m.id === id);
    if (item) order = addToOrder(order, item);
  } else if (button.matches('.qty-minus')) {
    order = decreaseQty(order, id);
  }

  saveOrder();
  renderOrder();
});
```

## 3. Escape clears the search box

After creating the search input listener in `main.js`, add:

```js
const searchInput = document.querySelector('#search');
searchInput.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    searchInput.value = '';
    searchText = '';
    renderMenu();
  }
});
```

## 4. Dark mode remembered in localStorage

This creates the toggle button and styles dynamically, so you do not need to edit the supplied HTML or CSS files:

```js
const themeStyle = document.createElement('style');
themeStyle.textContent = `
  body.dark { background: #171717; color: #eeeeee; }
  body.dark main > section,
  body.dark .menu-table,
  body.dark .order-panel,
  body.dark .booking-form { background: #252525; color: #eeeeee; }
  body.dark h1, body.dark h2 { color: #f2c36b; }
  body.dark .menu-table tbody tr:nth-child(even) { background: #303030; }
`;
document.head.append(themeStyle);

const themeButton = document.createElement('button');
themeButton.type = 'button';
themeButton.id = 'theme-toggle';
themeButton.textContent = 'Toggle dark mode';
document.querySelector('.site-header').append(themeButton);

document.body.classList.toggle('dark', localStorage.getItem('theme') === 'dark');
themeButton.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});
```

## 5. Debounce search by 300 ms

Replace the current `input` listener with:

```js
let searchTimer;
const searchInput = document.querySelector('#search');
searchInput.addEventListener('input', (event) => {
  const text = event.target.value;
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    searchText = text;
    renderMenu();
  }, 300);
});
```

If you also use the Escape feature, call `clearTimeout(searchTimer)` inside its handler before clearing the input.

## 6. Load events from JSON

Create `data/events.json` with:

```json
[
  { "day": "Monday", "title": "Beginners' HTML & CSS Clinic" },
  { "day": "Wednesday", "title": "JavaScript Study Group" },
  { "day": "Friday", "title": "Hackathon Warm-up Night" },
  { "day": "Saturday", "title": "Open Mic: Demo Your Project" }
]
```

Then add this function to `main.js` and call `loadEvents()` after the page starts:

```js
async function loadEvents() {
  const list = document.querySelector('.event-list');
  try {
    const response = await fetch('data/events.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const events = await response.json();
    list.replaceChildren(...events.map((event) => {
      const li = document.createElement('li');
      li.textContent = `${event.day} – ${event.title}`;
      return li;
    }));
  } catch (error) {
    console.error(error);
    list.replaceChildren('Could not load events');
  }
}
```

Use `textContent` for the event title so data is displayed as text rather than parsed as HTML.
