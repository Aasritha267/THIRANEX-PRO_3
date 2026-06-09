const express = require("express");

const app = express();

app.use(express.json());

let products = [
{
    id:1,
    name:"Laptop",
    price:50000
},
{
    id:2,
    name:"Phone",
    price:20000
}
];

app.get("/", (req, res) => {

    res.send("E-Commerce Backend Running");

});

app.get("/products", (req, res) => {

    res.json(products);

});

app.listen(3000, () => {

    console.log("Server Running on Port 3000");

});