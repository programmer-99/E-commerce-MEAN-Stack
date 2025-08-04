const express = require("express");
const Product = require("../db/product");
const { addProduct, updateProduct, deleteProduct, getAllProduct, getProductById } = require("./../handler/product-handler");
const router = express.Router();

router.post("", async (req, res) => {
    let model = req.body;
    let product = await addProduct(model);
    res.send(product)
})

router.put("/:id", async (req, res) => {
    let model = req.body;
    let id = req.params["id"];
    await updateProduct(id, model);
    res.send({ messege: "Updated" })

})

router.delete("/:id", async (req, res) => {
    let id = req.params["id"];
    await deleteProduct(id);
    res.send({ messege: "Deleted" })
})

router.get("/:id", async (req, res) => {
    let id = req.params["id"];
    let product = await getProductById(id);
    res.send(product)
})

router.get("", async (req, res) => {
    let products = await getAllProduct();
    res.send(products)
})


module.exports = router