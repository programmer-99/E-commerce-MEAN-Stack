const express = require("express");
const Category = require("../db/category");
const { addCategory, updateCategory,deleteCategory, getAllCategories,getCategoriesById } = require("../handler/category-handler");
const router = express.Router();

router.post("", async (req, res) => {
    let model = req.body;

    let result = await addCategory(model)
   
    res.send(result);
})
router.get("/:id", async (req, res) => {
   
    let id = req.params['id'];

    let resukt = await getCategoriesById(id)
    res.send(resukt);

})
router.put("/:id", async (req, res) => {
    let model = req.body;
    let id = req.params['id'];

    await updateCategory(id, model)
    res.send({ message: "updated" });

})

router.delete("/:id", async (req, res) => {
   
    let id = req.params['id'];

    await deleteCategory(id)
    res.send({ message: "deleted" });

})

router.get("", async (req, res)=>{
    let result = await getAllCategories();
    res.send(result)

})

module.exports = router;