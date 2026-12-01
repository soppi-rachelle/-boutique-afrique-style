const cartCount = document.querySelector("#cart-count");
const addToCartButtons = document.querySelectorAll(".add-to-cart");

let itemCount = 0;

addToCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    itemCount += 1;
    cartCount.textContent = itemCount;
  });
});
