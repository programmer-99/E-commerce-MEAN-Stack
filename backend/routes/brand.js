const express = require("express");
const { addBrand, updateBrand ,brandDelete, getBrandById, getBrands} = require("../handler/brand-handler");
const router = express.Router();

router.post("",async (req,res)=>{
    let model = req.body;
    let result = await addBrand(model);
    res.send(result)
})

router.put("/:id", async (req,res)=>{
    let model = req.body;
    let id = req.params["id"];
    await updateBrand(id, model);
    res.send({message:"updated"})
})

router.delete("/:id",async(req,res)=>{
    let id =  req.params["id"];
    await brandDelete(id);
    res.send({messaeg:"deleted"})
})

router.get("/:id", async(req,res)=>{
    let id = req.params["id"];
   let brand = await getBrandById(id);
    res.send(brand)
})

router.get("",async(req,res)=>{
    let brands = await getBrands()
    res.send(brands)
})




module.exports = router