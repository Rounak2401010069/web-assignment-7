let cart = [];
let total = 0;
function addToCart(product, price) {
cart.push({ product, price });
total += price;
displayCart();
}
function displayCart() {
let cartItems = document.getElementById("cartItems");
cartItems.innerHTML = "";
cart.forEach((item, index) => {
let li = document.createElement("li");
li.innerHTML = `
${item.product} - Rs.${item.price}
<button class="remove-btn" onclick="removeItem(${index})">Remove</button>`;
cartItems.appendChild(li);
});
document.getElementById("totalPrice").innerText = total;
}
function removeItem(index) {
total -= cart[index].price;
cart.splice(index, 1);
displayCart();
}
function checkout() {
let name = document.getElementById("customerName").value;
let address = document.getElementById("address").value;
if (cart.length === 0) {
alert("Cart is empty!");
return;
}
if (name === "" || address === "") {
alert("Please fill all checkout details.");
return;
}
alert("Order placed successfully! \nThank you, " + name);
cart = [];
total = 0;
displayCart();
document.getElementById("customerName").value = "";
document.getElementById("address").value = "";
}
