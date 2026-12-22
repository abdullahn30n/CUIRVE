/*
  CUIVRE Coffee Atelier - Basic JavaScript
  Only core features are kept here: navbar toggle, menu filter,
  details popup, custom cup builder, cart drawer, and reservation form.
*/

var WHATSAPP_NUMBER = "923191235712";
var cart = [];
var toastTimer = null;

var navbar = document.getElementById("navbar");
var menuBtn = document.getElementById("menuBtn");
var navLinks = document.getElementById("navLinks");

// Gives the fixed navbar a dark background once the user scrolls past 60px.
function handleScroll() {
  navbar.classList.toggle("is-scrolled", window.scrollY > 60);
}
window.addEventListener("scroll", handleScroll);

// Opens and closes the mobile navigation menu when the hamburger button is clicked.
menuBtn.addEventListener("click", function () {
  var isOpen = navLinks.classList.toggle("is-open");
  menuBtn.classList.toggle("is-open", isOpen);
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// Closes the mobile menu after a navigation link is clicked.
var links = navLinks.querySelectorAll("a");
for (var i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function () {
    navLinks.classList.remove("is-open");
    menuBtn.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
}

// Filters menu cards by comparing each card's data-category with the clicked button.
function filterMenu(category, clickedBtn) {
  var buttons = document.querySelectorAll(".filter-bar .chip");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("is-active");
  }
  clickedBtn.classList.add("is-active");

  var cards = document.querySelectorAll("#menuGrid .mcard");
  for (var j = 0; j < cards.length; j++) {
    var match = category === "all" || cards[j].getAttribute("data-category") === category;
    cards[j].classList.toggle("is-hidden", !match);
  }
}

// Opens the details popup and fills it with the selected menu item's information.
function openDetails(name, category, price, desc, ingredients, imgPath) {
  var modal = document.getElementById("detailModal");
  var img = document.getElementById("modalImg");

  document.getElementById("modalCat").textContent = category;
  document.getElementById("modalTitle").textContent = name;
  document.getElementById("modalDesc").textContent = desc;
  document.getElementById("modalIngr").textContent = ingredients;
  document.getElementById("modalPrice").textContent = "Rs. " + price.toFixed(2);
  img.src = imgPath;
  img.alt = name;

  document.getElementById("modalAddBtn").onclick = function () {
    addToCart(name, price, "");
    closeDetails();
  };

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
}

function closeDetails() {
  var modal = document.getElementById("detailModal");
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}

// Reads the selected drink options, calculates the total price, and updates the live preview card.
function updateBuilder() {
  var drinkOpt = document.getElementById("bDrink").selectedOptions[0];
  var milkOpt = document.getElementById("bMilk").selectedOptions[0];
  var sizeOpt = document.getElementById("bSize").selectedOptions[0];
  var sweet = document.getElementById("bSweet").value;

  var total = parseFloat(drinkOpt.dataset.price) + parseFloat(milkOpt.dataset.price) + parseFloat(sizeOpt.dataset.price);
  var details = [milkOpt.value, sweet];

  var extras = document.querySelectorAll(".b-extra");
  for (var i = 0; i < extras.length; i++) {
    if (extras[i].checked) {
      total += parseFloat(extras[i].dataset.price);
      details.push(extras[i].value);
    }
  }

  var title = sizeOpt.value + " " + drinkOpt.value;
  var summary = details.join(" · ");

  document.getElementById("builderImg").src = drinkOpt.dataset.img;
  document.getElementById("builderTitle").textContent = title;
  document.getElementById("builderSummary").textContent = summary;
  document.getElementById("builderPrice").textContent = "Rs. " + total.toFixed(2);

  return { name: title, price: total, details: summary };
}

function addCustomCup() {
  var cup = updateBuilder();
  addToCart(cup.name, cup.price, cup.details);
}

// Opens and closes the right-side order drawer.
function openCart() {
  document.getElementById("cartDrawer").classList.add("is-open");
  document.getElementById("cartDrawer").setAttribute("aria-hidden", "false");
}

function closeCart() {
  document.getElementById("cartDrawer").classList.remove("is-open");
  document.getElementById("cartDrawer").setAttribute("aria-hidden", "true");
}

document.getElementById("cartOpenBtn").addEventListener("click", openCart);

// Adds an item to the cart array, or increases quantity if the same item is already there.
function addToCart(name, price, details) {
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].name === name && cart[i].details === details) {
      cart[i].qty += 1;
      updateCartDisplay();
      showToast(name + " added to your order.");
      return;
    }
  }
  cart.push({ name: name, price: price, details: details, qty: 1 });
  updateCartDisplay();
  showToast(name + " added to your order.");
}

// Adjusts item quantity (+1 or -1) and removes the item if quantity hits zero.
function changeQty(index, amount) {
  cart[index].qty += amount;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  updateCartDisplay();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCartDisplay();
}

function clearCart() {
  cart = [];
  updateCartDisplay();
}

// Rebuilds the cart HTML list, navbar item counter, and total amount from the cart array.
function updateCartDisplay() {
  var list = document.getElementById("cartList");
  list.innerHTML = "";
  var total = 0;
  var count = 0;

  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    var lineTotal = item.price * item.qty;
    total += lineTotal;
    count += item.qty;

    var li = document.createElement("li");
    li.className = "cart-item";
    li.innerHTML =
      '<div class="cart-item__top"><h4>' + item.name + '</h4><span class="cart-item__price">Rs. ' + lineTotal.toFixed(2) + "</span></div>" +
      (item.details ? '<p class="cart-item__opts">' + item.details + "</p>" : "") +
      '<div class="cart-item__qty">' +
      '<button class="qty-btn" type="button" onclick="changeQty(' + i + ', -1)">-</button>' +
      "<span>" + item.qty + "</span>" +
      '<button class="qty-btn" type="button" onclick="changeQty(' + i + ', 1)">+</button>' +
      '<button class="remove-btn" type="button" onclick="removeItem(' + i + ')">Remove</button>' +
      "</div>";
    list.appendChild(li);
  }

  document.getElementById("cartEmpty").style.display = cart.length === 0 ? "block" : "none";
  document.getElementById("cartTotal").textContent = "Rs. " + total.toFixed(2);
  document.getElementById("cartCount").textContent = count;
}

// Turns the cart items, chosen order type, and notes into a pre-filled WhatsApp message.
function sendOrderWhatsApp() {
  if (cart.length === 0) {
    showToast("Please add at least one item first.");
    return;
  }

  var mode = document.querySelector('input[name="orderMode"]:checked').value;
  var note = document.getElementById("cartNote").value.trim();
  var message = "Hi CUIVRE, I would like to place an order (" + mode + "):\n";
  var total = 0;

  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    total += item.price * item.qty;
    message += "- " + item.qty + " x " + item.name + (item.details ? " (" + item.details + ")" : "") + "\n";
  }

  message += "Total: Rs. " + total.toFixed(2) + (note ? "\nNotes: " + note : "");
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message), "_blank");
}

// Validates the reservation form fields before opening a pre-filled WhatsApp booking message.
function submitReservation(event) {
  event.preventDefault();

  var name = document.getElementById("rName").value.trim();
  var date = document.getElementById("rDate").value;
  var time = document.getElementById("rTime").value;
  var guests = document.getElementById("rGuests").value;
  var note = document.getElementById("rNote").value.trim();

  var errName = document.getElementById("errName");
  var errDate = document.getElementById("errDate");
  var errTime = document.getElementById("errTime");
  errName.textContent = errDate.textContent = errTime.textContent = "";

  var valid = true;
  if (name.length < 2) { errName.textContent = "Please enter your name."; valid = false; }
  if (!date) { errDate.textContent = "Please choose a date."; valid = false; }
  if (!time) { errTime.textContent = "Please choose a time."; valid = false; }
  if (!valid) return false;

  var message = "Hi CUIVRE, I would like to reserve a table.\nName: " + name + "\nDate: " + date + "\nTime: " + time + "\nGuests: " + guests;
  if (note) message += "\nNotes: " + note;

  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message), "_blank");
  showToast("Reservation ready in WhatsApp!");
  return false;
}

// Shows a temporary notification message at the bottom of the screen.
function showToast(text) {
  var toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("is-show");
  }, 2500);
}

// Closes the modal or cart drawer when clicking the backdrop or pressing Escape.
document.getElementById("detailModal").addEventListener("click", function (e) {
  if (e.target.id === "detailModal") closeDetails();
});
document.getElementById("cartDrawer").addEventListener("click", function (e) {
  if (e.target.id === "cartDrawer") closeCart();
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") { closeDetails(); closeCart(); }
});

// Sets the earliest selectable reservation date to today and initializes page state.
document.getElementById("rDate").setAttribute("min", new Date().toISOString().split("T")[0]);
handleScroll();
updateBuilder();
updateCartDisplay();
