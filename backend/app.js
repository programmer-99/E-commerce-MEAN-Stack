const expores = require("express");
const mongoose = require("mongoose");

const app = expores();
const port = 3000;

const categoryRoutes = require("./routes/category")
const brandRoutes = require("./routes/brand")
const productRoutes = require("./routes/product")
const customerRoutes = require("./routes/customer")
const orderRoutes =  require("./routes/order")
const authRoutes = require("./routes/auth")







const cors = require("cors");
const { verifyToken, isAdmin } = require("./middleware/middleware");

app.use(cors())
app.use(expores.json())
app.get("/", (req, res) => {
    res.send("server run api")
})

app.use("/category", verifyToken, isAdmin, categoryRoutes);
app.use("/brand", verifyToken, isAdmin, brandRoutes)
app.use("/product", verifyToken, isAdmin, productRoutes)
app.use("/customer", verifyToken, customerRoutes)
app.use("/orders", verifyToken, isAdmin, orderRoutes)
app.use("/auth", authRoutes)



async function connectDb() {
    await mongoose.connect("mongodb://localhost:27017", {

        dbName: "e-comm-db"
    });
    console.log("mongoDb connected")
}
connectDb().catch((err) => {
    console.error(err)
})

app.listen(port, () => {
    console.log("Server runing")
})