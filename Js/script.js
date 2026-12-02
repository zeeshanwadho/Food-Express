
// =====================================
// FOOD EXPRESS - COMPLETE JAVASCRIPT
// =====================================

// 1. FOOD MENU

const foods = [
  {
    id: 1,
    name: "Classic Burger",
    category: "Burger",
    price: 650,
    image: "img/burger.jpg.jpg"
  },
  {
    id: 2,
    name: "Cheese Pizza",
    category: "Pizza",
    price: 1200,
    image: "img/pizza.jpg.jpg"
  },
  {
    id: 3,
    name: "Chicken Biryani",
    category: "Biryani",
    price: 450,
    image: "img/biryani.jpg.jpg"
  },
  {
    id: 4,
    name: "French Fries",
    category: "Burger",
    price: 300,
    image: "img/fries.jpg.jpg"
  },
  {
    id: 5,
    name: "Cold Drink",
    category: "Drinks",
    price: 150,
    image: "img/drink.jpg.jpg"
  },
  {
    id: 6,
    name: "Pepperoni Pizza",
    category: "Pizza",
    price: 1450,
    image: "img/pepperoni.jpg.jpg"
  }
];



// 2. VARIABLES
let cart = JSON.parse(localStorage.getItem("foodCart")) || [];
let currentFilter = "All";


// 3. DISPLAY FOOD
function displayFoods(list) {

  const grid = document.getElementById("food-grid");

  if (list.length === 0) {
    grid.innerHTML = "<h3>No food found!</h3>";
    return;
  }

  grid.innerHTML = list.map(food => `

    <div class="food-card">

      <img
        src="${food.image}"
        alt="${food.name}"
        onerror="this.src='https://placehold.co/500x300?text=Food+Image'"
      >

      <div class="food-info">

        <h3>${food.name}</h3>

        <p>Rs. ${food.price.toLocaleString("en-PK")}</p>

        <button onclick="addToCart(${food.id})">
          Add to Cart +
        </button>

      </div>

    </div>

  `).join("");

}


// 4. FILTER FOOD BY CATEGORY
function filterFood(category) {

  currentFilter = category;

  const searchText =
    document.getElementById("search").value.toLowerCase();

  const filtered = foods.filter(food => {

    const categoryMatch =
      category === "All" || food.category === category;

    const searchMatch =
      food.name.toLowerCase().includes(searchText);

    return categoryMatch && searchMatch;

  });

  displayFoods(filtered);

}


// 5. SEARCH FOOD
document.getElementById("search").addEventListener("input", function () {

  const searchText = this.value.toLowerCase();

  const filtered = foods.filter(food => {

    const categoryMatch =
      currentFilter === "All" ||
      food.category === currentFilter;

    return categoryMatch &&
      food.name.toLowerCase().includes(searchText);

  });

  displayFoods(filtered);

});


// 6. ADD FOOD TO CART
function addToCart(id) {

  const food = foods.find(item => item.id === id);

  const existing = cart.find(item => item.id === id);

  if (existing) {

    existing.quantity++;

  } else {

    cart.push({
      ...food,
      quantity: 1
    });

  }

  saveCart();

  alert(food.name + " added to your cart!");

}


// 7. SAVE CART
function saveCart() {

  localStorage.setItem("foodCart", JSON.stringify(cart));

  updateCart();

}


// 8. UPDATE CART
function updateCart() {

  const count = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  document.getElementById("cart-count").textContent = count;

  document.getElementById("cart-total").textContent =
    total.toLocaleString("en-PK");


  const container = document.getElementById("cart-items");

  container.innerHTML = cart.map(item => `

    <div class="cart-item">

      <div>
        <strong>${item.name}</strong>

        <p>Rs. ${item.price} × ${item.quantity}</p>
      </div>

      <div>

        <button onclick="changeQuantity(${item.id}, -1)">
          −
        </button>

        <button onclick="changeQuantity(${item.id}, 1)">
          +
        </button>

        <button onclick="removeItem(${item.id})">
          ✕
        </button>

      </div>

    </div>

  `).join("");

}


// 9. CHANGE QUANTITY
function changeQuantity(id, amount) {

  const item = cart.find(food => food.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {

    cart = cart.filter(food => food.id !== id);

  }

  saveCart();

}


// 10. REMOVE ITEM
function removeItem(id) {

  cart = cart.filter(item => item.id !== id);

  saveCart();

}


// 11. OPEN AND CLOSE CART
function toggleCart() {

  const panel = document.getElementById("cart-panel");

  panel.style.display =
    panel.style.display === "block" ? "none" : "block";

}


// 12. CHECKOUT
function checkout() {

  if (cart.length === 0) {

    alert("Your cart is empty!");

    return;

  }

  document.getElementById("cart-panel").style.display = "none";

  const section = document.getElementById("checkout-section");

  section.style.display = "block";

  section.scrollIntoView({
    behavior: "smooth"
  });

}


// 13. PLACE ORDER
document.getElementById("checkout-form").addEventListener(
  "submit",
  function(event) {

    event.preventDefault();

    if (cart.length === 0) {

      alert("Your cart is empty!");

      return;

    }

    const order = {

      number: "FE" + Date.now().toString().slice(-8),

      customer: document.getElementById("customer-name").value,

      phone: document.getElementById("customer-phone").value,

      address: document.getElementById("customer-address").value,

      payment: document.getElementById("payment-method").value,

      items: [...cart],

      total: cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
      ),

      status: "Order Placed",

      date: new Date().toLocaleString()

    };


    localStorage.setItem("lastOrder", JSON.stringify(order));

    cart = [];

    saveCart();

    this.reset();

    document.getElementById("checkout-section").style.display = "none";

    alert("Congratulations! Your order has been placed.");

    showTracking(order);

  }
);


// 14. ORDER TRACKING
function showTracking(order) {

  const section = document.getElementById("tracking-section");

  section.style.display = "block";

  document.getElementById("order-number").textContent =
    "Order ID: " + order.number;


  const steps = [
    "Order Placed",
    "Preparing Food",
    "Out for Delivery",
    "Delivered"
  ];

  const currentStep = steps.indexOf(order.status);

  document.getElementById("order-status").innerHTML =
    steps.map((step, index) => `

      <div class="tracking-step">

        ${index <= currentStep ? "✅" : "⏳"}

        ${step}

      </div>

    `).join("");


  section.scrollIntoView({
    behavior: "smooth"
  });

}


// 15. RESTORE PREVIOUS ORDER
const lastOrder = JSON.parse(
  localStorage.getItem("lastOrder")
);

if (lastOrder) {

  console.log("Previous Order:", lastOrder);

}


// 16. INITIALIZE WEBSITE
displayFoods(foods);

updateCart();

console.log("FoodExpress website loaded successfully!");
