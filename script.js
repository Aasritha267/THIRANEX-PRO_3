const products = [
    {
        id: 1,
        name: "Laptop",
        price: 50000
    },
    {
        id: 2,
        name: "Phone",
        price: 20000
    }
];

let cart = [];

const container = document.getElementById("productContainer");

products.forEach(product => {

    const div = document.createElement("div");

    div.className = "product";

    div.innerHTML = `
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>
        <button onclick="addToCart(${product.id})">
            Add To Cart
        </button>
    `;

    container.appendChild(div);

});

function addToCart(id){

    const product = products.find(
        p => p.id === id
    );

    cart.push(product);

localStorage.setItem(
    "cart",
    JSON.stringify(cart)
);

alert(product.name + " added to cart!");
}