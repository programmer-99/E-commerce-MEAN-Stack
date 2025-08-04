const Category = require("./../db/category")

async function addCategory(model){
   let category = new Category({
        name: model.name,
    });
    await category.save();
    return category.toObject();

}
async function updateCategory(id,model){

    await Category.findByIdAndUpdate({ _id: id }, model);
    return

}
async function deleteCategory(id){

    await Category.findByIdAndDelete(id);
    return

}
async function getAllCategories(){
    let categories = await Category.find();
    return categories.map(c=> c.toObject())
}
async function getCategoriesById(id){
    let category = await Category.findById(id);
    return category.toObject()
}
module.exports = {addCategory,updateCategory,deleteCategory,getAllCategories,getCategoriesById}