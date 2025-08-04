const Wishlist = require("./../db/wishList");
async function addToWhishList(userId, productId){
    const wishlist = new Wishlist({
        userId:userId,
        productId:productId
    });
    await wishlist.save();
    return wishlist.toObject();
}

async function removeWishlist(userId , productId){
    await   Wishlist.deleteMany({
        userId:userId,
        productId:productId
    });

}
async function getWishlist(userId){
    let wishlists=await Wishlist.find({userId:userId}).populate('productId');
    return wishlists.map((x)=>x.toObject().productId)
}

module.exports = {addToWhishList , removeWishlist ,getWishlist}