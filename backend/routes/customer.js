const express = require("express");
const { getNewProducts, getFeaturedProducts, getProductForListing, getProductById } = require("../handler/product-handler");
const { getAllCategories } = require("../handler/category-handler");
const { getBrands } = require("../handler/brand-handler");
const { getWishlist, addToWhishList, removeWishlist } = require("../handler/whislist-handler");
const { getCartItems, addToCart, removeFromCart, clearCart } = require("../handler/shopping-cart-handler");
const { addOrder, getCustomerOrders } = require("../handler/order-handler");
const router = express.Router();


router.get("/new-products", async (req, res) => {
    const product = await getNewProducts();
    res.send(product)
})

router.get("/featured-products", async (req, res) => {
    const product = await getFeaturedProducts()
    res.send(product)
})

router.get("/categories", async (req, res) => {
    const category = await getAllCategories()
    res.send(category)
})

router.get("/brands", async (req, res) => {
    const brand = await getBrands()
    res.send(brand)
})

router.get("/products", async (req, res) => {
    const { searchTerm, categoryId, page, pageSize, sortBy, sortOrder, brandId } = req.query;
    const products = await getProductForListing(searchTerm, categoryId, page, pageSize, sortBy, sortOrder, brandId);
    res.send(products)
})

router.get("/product/:id", async (req, res) => {
    const id = req.params["id"];
    const product = await getProductById(id);
    res.send(product)
})

router.get("/wishlists", async (req, res) => {
    console.log(req.user, 'user');
    const userId = req.user.id;
    const items = await getWishlist(userId)
    res.send(items)
})

router.post("/wishlists/:id", async (req, res) => {
    console.log(req.user, 'user');
    const userId = req.user.id;
    const productId = req.params.id
    const items = await addToWhishList(userId, productId)
    res.send(items)
})
router.delete("/wishlists/:id", async (req, res) => {
    console.log(req.user, 'user');
    const userId = req.user.id;
    const productId = req.params.id
    await removeWishlist(userId, productId)
    res.send({ message: 'ok' })
})


router.get("/carts", async (req, res) => {
    console.log(req.user, 'user');
    const userId = req.user.id;
    const items = await getCartItems(userId)
    res.send(items)
})

router.post("/carts/:id", async (req, res) => {
    console.log(req.user, 'user');
    const userId = req.user.id;
    const productId = req.params.id;
    const qunatity = req.body.quantity
    const items = await addToCart(userId, productId, qunatity)
    res.send(items)
})
router.delete("/carts/:id", async (req, res) => {
    console.log(req.user, 'user');
    const userId = req.user.id;
    const productId = req.params.id;
    const items = await removeFromCart(userId, productId)
    res.send(items)
})

router.post("/order", async (req, res) => {
    const userId = req.user.id;
    const order = req.body;
    await addOrder(userId, order);
    await clearCart(userId)

    return res.send(
        {
            message: "Order Created"
        })
})

router.get("/orders", async (req, res) => {
    const userId = req.user.id;
    const orders = await getCustomerOrders(userId);
    return res.send(orders)
   
})
module.exports = router