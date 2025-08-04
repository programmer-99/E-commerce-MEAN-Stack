export interface Product {
    _id?: string
    name: string
    description: string
    shorDescription: string
    price: number
    discount: number
    images: string[]
    categoryId: any,
    brandId:any,
    isFeatured:Boolean,
    isNewProduct:Boolean
}