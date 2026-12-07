// =====================================================================
// logic.js – PART 2: pure functions for The Byte Café
// These functions depend only on their arguments and do not touch the DOM.
// =====================================================================

// 2a. Format a price with the Kenyan shilling label and number separators.
export function formatPrice(amount) {
  return `KSh ${amount.toLocaleString('en-KE')}`;
}

// 2b. Choose a greeting from the hour of the day (0–23).
export function greeting(hour) {
  if (hour < 12) {
    return 'Good morning';
  } else if (hour < 17) {
    return 'Good afternoon';
  }
  return 'Good evening';
}

// 2c. The café is open Monday–Saturday, from 07:00 through 20:59.
export function isOpen(day, hour) {
  return day >= 1 && day <= 6 && hour >= 7 && hour < 21;
}

// 2d. Return all items, or only those in the requested category.
export function filterByCategory(items, category) {
  if (category === 'all') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

// 2e. Search both the name and description without case or outer-space sensitivity.
export function searchItems(items, text) {
  const query = text.trim().toLowerCase();
  return items.filter((item) =>
    item.name.toLowerCase().includes(query) ||
    item.description.toLowerCase().includes(query));
}

// 2f. Add each line's price multiplied by its quantity.
export function orderTotal(order) {
  return order.reduce((sum, line) => sum + line.price * line.qty, 0);
}

// 2g. Count units, not distinct order lines.
export function countItems(order) {
  return order.reduce((sum, line) => sum + line.qty, 0);
}

// 2h. Return a new order array, increasing an existing line or adding a new one.
export function addToOrder(order, item) {
  const existing = order.find((line) => line.id === item.id);
  if (existing) {
    return order.map((line) =>
      (line.id === item.id ? { ...line, qty: line.qty + 1 } : line));
  }
  return [...order, { id: item.id, name: item.name, price: item.price, qty: 1 }];
}

// 2i. Return a new array without the selected order line.
export function removeFromOrder(order, id) {
  return order.filter((line) => line.id !== id);
}

// Revision exercise 18.3: count how many menu items belong to each category.
export function countByCategory(items) {
  return items.reduce((counts, item) => {
    counts[item.category] = (counts[item.category] ?? 0) + 1;
    return counts;
  }, {});
}
