const body = document.body;
const cartButton = document.querySelector(".cart-button");
const closeCartButton = document.querySelector(".close-cart");
const cartCount = document.querySelector("#cartCount");
const cartItems = document.querySelector("#cartItems");
const cartTotal = document.querySelector("#cartTotal");
const addButtons = document.querySelectorAll("[data-product]");

const cart = [];

function renderCart() {
  cartCount.textContent = cart.length;
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = `$${total}`;

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Todavia no agregaste nada de la banda.</p>';
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-line">
          <div>
            <strong>${item.name}</strong>
            <span>Mosquetermos Club</span>
          </div>
          <strong>$${item.price}</strong>
        </div>
      `
    )
    .join("");
}

function openCart() {
  body.classList.add("cart-open");
  cartButton.setAttribute("aria-expanded", "true");
  document.querySelector("#cart").setAttribute("aria-hidden", "false");
}

function closeCart() {
  body.classList.remove("cart-open");
  cartButton.setAttribute("aria-expanded", "false");
  document.querySelector("#cart").setAttribute("aria-hidden", "true");
}

addButtons.forEach((button) => {
  button.addEventListener("click", () => {
    cart.push({
      name: button.dataset.product,
      price: Number(button.dataset.price),
    });
    renderCart();
    openCart();
  });
});

cartButton.addEventListener("click", openCart);
closeCartButton.addEventListener("click", closeCart);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeCart();
  }
});
