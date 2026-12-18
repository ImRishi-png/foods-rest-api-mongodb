const API_URL = '/api/foods';
const form = document.getElementById('food-form');
const listEl = document.getElementById('food-list');
const countEl = document.getElementById('item-count');
const statusEl = document.getElementById('status-msg');

async function loadFoods() {
  try {
    const res = await fetch(API_URL);
    const json = await res.json();
    const items = json.data || [];

    countEl.textContent = `${items.length} ${items.length === 1 ? 'item' : 'items'}`;
    listEl.innerHTML = '';

    items.forEach((item) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${item.name}</td>
        <td>${item.category}</td>
        <td>Rs. ${Number(item.price).toFixed(2)}</td>
        <td><button class="btn-delete" data-id="${item._id}">Delete</button></td>
      `;
      listEl.appendChild(tr);
    });
  } catch (err) {
    statusEl.textContent = 'Failed to load items from API.';
  }
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    name: document.getElementById('name').value.trim(),
    category: document.getElementById('category').value,
    price: Number(document.getElementById('price').value),
  };

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error('Request failed');
    form.reset();
    statusEl.textContent = `Added "${payload.name}"`;
    loadFoods();
  } catch (err) {
    statusEl.textContent = 'Error adding item. Check server logs.';
  }
});

listEl.addEventListener('click', async (e) => {
  if (!e.target.classList.contains('btn-delete')) return;
  const id = e.target.getAttribute('data-id');

  try {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Delete failed');
    statusEl.textContent = 'Item deleted.';
    loadFoods();
  } catch (err) {
    statusEl.textContent = 'Error deleting item.';
  }
});

loadFoods();
