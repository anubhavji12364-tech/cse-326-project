let count = 0;
let total = 0;

// 1. Product ko cart mein add karne ke liye
function addToCart(name, price) {
  count = count + 1;
  total = total + price;

  // Navbar count aur total amount update karna
  document.getElementById("cart-count").innerText = count;
  document.getElementById("cart-total").innerText = total;

  // Pehli baar item add hone par "empty" message hatana
  let cartList = document.getElementById("cart-items");
  if (count === 1) {
    cartList.innerHTML = "";
  }

  // Cart list mein item ka naam aur price dikhana
  cartList.innerHTML += "<p>" + name + " — ₹" + price + "</p>";
}

// 2. Cart box kholne aur band karne ke liye
function toggleCart() {
  document.getElementById("cart-modal").classList.toggle("hidden");
}

// 3. Order submit karne ke liye
function placeOrder(event) {
  event.preventDefault();
  let customerName = document.getElementById("cust-name").value;
  alert("Thank you, " + customerName + "! Your order of ₹" + total + " has been placed.");
  location.reload(); // Page reset karne ke liye
}