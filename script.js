let cart = [];
let total = 0;

function addToCart(item, price) {
  cart.push({ item, price });
  total += price;
  updateCart();
  showToast(`${item} added to cart 🛒`);
}

function updateCart() {
  const cartList = document.getElementById("cartItems");
  cartList.innerHTML = "";
  cart.forEach((food, index) => {
    const li = document.createElement("li");
    li.innerHTML = `${food.item} - ₹${food.price} <button onclick="removeItem(${index})">❌</button>`;
    cartList.appendChild(li);
  });
  document.getElementById("totalPrice").innerText = `Total: ₹${total}`;
}

function removeItem(index) {
  total -= cart[index].price;
  cart.splice(index, 1);
  updateCart();
}

function checkout() {
  if (cart.length === 0) {
    showToast("Your cart is empty! 🛍️");
    return;
  }
  showToast("Order placed successfully! 🎉");
  cart = [];
  total = 0;
  updateCart();
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerText = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2000);
}

// Toast styling dynamically
const style = document.createElement("style");
style.textContent = `
.toast {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background: #333;
  color: white;
  padding: 10px 15px;
  border-radius: 8px;
  opacity: 0.9;
  font-size: 0.9rem;
  animation: fadeInOut 2s;
}
@keyframes fadeInOut {
  0% { opacity: 0; transform: translateY(20px); }
  20%, 80% { opacity: 1; transform: translateY(0); }
  100% { opacity: 0; transform: translateY(20px); }
}`;
document.head.appendChild(style);
