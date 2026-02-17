const form = document.querySelector("#quote-form");
const itemsBody = document.querySelector("#quote-items");
const subtotalEl = document.querySelector("#subtotal");
const totalEl = document.querySelector("#total");
const emptyState = document.querySelector("#empty-state");
const taxInput = document.querySelector("#tax");
const clearButton = document.querySelector("#clear-items");

const state = {
  items: [],
};

function formatCurrency(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

function calculateSubtotal() {
  return state.items.reduce((sum, item) => sum + item.quantity * item.price, 0);
}

function updateSummary() {
  const subtotal = calculateSubtotal();
  const taxPercent = Number(taxInput.value) || 0;
  const total = subtotal + subtotal * (taxPercent / 100);

  subtotalEl.textContent = formatCurrency(subtotal);
  totalEl.textContent = formatCurrency(total);
}

function renderItems() {
  itemsBody.innerHTML = "";

  if (state.items.length === 0) {
    emptyState.hidden = false;
    updateSummary();
    return;
  }

  emptyState.hidden = true;

  state.items.forEach((item, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.description}</td>
      <td>${item.quantity}</td>
      <td>${formatCurrency(item.price)}</td>
      <td>${formatCurrency(item.quantity * item.price)}</td>
      <td><button type="button" class="remove" data-index="${index}">Remover</button></td>
    `;

    itemsBody.appendChild(row);
  });

  updateSummary();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const description = document.querySelector("#description").value.trim();
  const quantity = Number(document.querySelector("#quantity").value);
  const price = Number(document.querySelector("#price").value);

  if (!description || quantity <= 0 || price < 0) {
    return;
  }

  state.items.push({ description, quantity, price });
  form.reset();
  document.querySelector("#quantity").value = 1;

  renderItems();
});

itemsBody.addEventListener("click", (event) => {
  const target = event.target;

  if (!(target instanceof HTMLElement)) {
    return;
  }

  if (target.classList.contains("remove")) {
    const index = Number(target.dataset.index);
    state.items.splice(index, 1);
    renderItems();
  }
});

taxInput.addEventListener("input", updateSummary);

clearButton.addEventListener("click", () => {
  state.items = [];
  renderItems();
});

renderItems();
