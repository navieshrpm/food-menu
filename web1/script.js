// Select every "Order Now" button on the page.
const orderButtons = document.querySelectorAll(".order-button");

orderButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const foodName = button.dataset.food;

    console.log(`${foodName} order clicked`);
    alert("Order placed successfully! 🍔");
  });
});
