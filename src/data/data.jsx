import tas1 from "../img/tas1.jpg"
import tas2 from "../img/tas2.jpg"
import camera from "../img/camera.jpg"
import game from "../img/game.jpg"
import jaket from "../img/jaket.jpg"
import jam from "../img/jam.jpg"
import mic from "../img/mic.jpg"
import parfum from "../img/parfum.jpg"
import sepatu1 from "../img/sepatu1.jpg"
import sepatu2 from "../img/sepatu2.jpg"

export const userData = {
    name: "user",
    email: "user@gmail.com",
    joinDate: "2024-10-24",
    totalOrders: 3,
    totalSpent: "Rp500.000",
};

export const orders = [
    {id: 3, img: sepatu2, product: "Female Shoes", status: "Delivering", total: "Rp200.000"},
    {id: 2, img: parfum, product: "New Parfume", status: "Delivered", total: "Rp150.000"},
    {id: 1, img: jaket, product: "Jacket", status: "Delivered", total: "Rp150.000"},
];

export const products = [
    {id: 1, name: "Sling Bag", price: "Rp200.000", image: tas2},
    {id: 2, name: "Watch", price: "Rp200.000", image: jam},
    {id: 3, name: "New Parfume", price: "Rp150.000", image: parfum},
    {id: 4, name: "Shoes", price: "Rp300.000", image: sepatu1},
    {id: 5, name: "Jacket", price: "Rp150.000", image: jaket},
    {id: 6, name: "Female Shoes", price: "Rp200.000", image: sepatu2},
    {id: 7, name: "XBox", price: "Rp2.000.000", image: game},
    {id: 8, name: "Camera", price: "Rp2.000.000", image: camera},
    {id: 9, name: "Sling Bag", price: "Rp200.000", image: tas1},
    {id: 10, name: "Microphone", price: "Rp900.000", image: mic},
]
    

