const STORAGE_KEY = "nsbFavorites";

const menuItems = [
  { id: "sourdough", name: "Signature Sourdough", category: "Bread" },
  { id: "croissant", name: "Butter Croissant", category: "Pastry" },
  { id: "cinnamon-roll", name: "Cardamom Cinnamon Roll", category: "Pastry" },
  { id: "berry-tart", name: "Seasonal Berry Tart", category: "Cake" }
];

let favorites = loadFavorites();

function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveFavorites() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}

function toggleFavorite(itemId) {
  if (favorites.includes(itemId)) {
    favorites = favorites.filter((id) => id !== itemId);
  } else {
    favorites.push(itemId);
  }
  saveFavorites();
  renderFavoritesUI();
}

function renderFavoritesUI() {
  const buttons = document.querySelectorAll("[data-favorite-id]");
  buttons.forEach((btn) => {
    const id = btn.getAttribute("data-favorite-id");
    const isSaved = favorites.includes(id);
    btn.setAttribute("aria-pressed", String(isSaved));
    btn.textContent = isSaved ? "Saved Favorite" : "Save Favorite";
  });

  const summary = document.getElementById("favorites-summary");
  if (summary) {
    const names = menuItems
      .filter((item) => favorites.includes(item.id))
      .map((item) => item.name);
    summary.textContent = names.length
      ? `Saved favorites: ${names.join(", ")}`
      : "No saved favorites yet.";
  }
}

function setFieldError(input, message) {
  if (!input) return;
  let errorEl = input.parentElement?.querySelector(".form-error");
  if (!errorEl) {
    errorEl = document.createElement("span");
    errorEl.className = "form-error";
    errorEl.style.display = "block";
    errorEl.style.color = "#b00020";
    errorEl.style.fontSize = "0.9rem";
    input.insertAdjacentElement("afterend", errorEl);
  }
  errorEl.textContent = message;
}

function validateOrderForm(form) {
  const nameInput = form.querySelector('input[name="name"], #name');
  const emailInput = form.querySelector('input[name="email"], #email');
  let valid = true;

  if (nameInput) {
    const nameVal = nameInput.value.trim();
    if (nameVal.length < 2) {
      setFieldError(nameInput, "Please enter at least 2 characters for your name.");
      valid = false;
    } else {
      setFieldError(nameInput, "");
    }
  }

  if (emailInput) {
    const emailVal = emailInput.value.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
    if (!emailOk) {
      setFieldError(emailInput, "Please enter a valid email address.");
      valid = false;
    } else {
      setFieldError(emailInput, "");
    }
  }

  return valid;
}

document.addEventListener("DOMContentLoaded", () => {
  renderFavoritesUI();

  document.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-favorite-id]");
    if (!btn) return;
    toggleFavorite(btn.getAttribute("data-favorite-id"));
  });

  const form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", (event) => {
      if (!validateOrderForm(form)) {
        event.preventDefault();
      }
    });
  }
});
