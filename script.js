// =====================================
// BRADY'S SNEAKER STORE
// Professional Shopping System
// =====================================


// STEP 1: Store information

let shoePrice = 100;
let shoesSold = 10;
let revenue = shoePrice * shoesSold;
let cartCount = 0;


// STEP 2: Find HTML elements

let quantityText = document.getElementById("quantity");
let summaryQuantity = document.getElementById("summaryQuantity");
let revenueText = document.getElementById("revenue");
let priceText = document.getElementById("displayPrice");
let summaryPrice = document.getElementById("summaryPrice");
let cartText = document.getElementById("cartCount");
let message = document.getElementById("message");


// STEP 3: Update the shopping screen

function updateScreen() {

    revenue = shoePrice * shoesSold;

    quantityText.textContent = shoesSold;

    summaryQuantity.textContent = shoesSold;

    revenueText.textContent = "$" + revenue.toLocaleString("en-US");

    priceText.textContent = "$" + shoePrice;

    summaryPrice.textContent = "$" + shoePrice;

    cartText.textContent = cartCount;

}


// STEP 4: Increase sneaker quantity

function increaseQuantity() {

    shoesSold = shoesSold + 1;

    message.textContent = "";

    updateScreen();

}


// STEP 5: Decrease sneaker quantity

function decreaseQuantity() {

    if (shoesSold > 1) {

        shoesSold = shoesSold - 1;

        message.textContent = "";

        updateScreen();

    }

}


// STEP 6: Add sneakers to shopping cart

function addToCart() {

    cartCount = cartCount + shoesSold;

    message.textContent =
        "✓ Successfully added " + shoesSold + " sneakers to your cart!";

    message.classList.add("completed");

    updateScreen();

}


// STEP 7: Connect buttons to JavaScript

document.getElementById("increaseBtn")
    .addEventListener("click", increaseQuantity);

document.getElementById("decreaseBtn")
    .addEventListener("click", decreaseQuantity);

document.getElementById("addBtn")
    .addEventListener("click", addToCart);


// STEP 8: Display starting information

updateScreen();


// =====================================
// END OF BRADY'S SNEAKER STORE
// =====================================