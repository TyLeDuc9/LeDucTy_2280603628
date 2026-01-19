//CAU1
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}
//CAU2 
const products = [
  new Product(1, "iPhone 15", 35000000, 5, "Electronics", true),
  new Product(2, "Samsung S23", 28000000, 0, "Electronics", true),
  new Product(3, "AirPods Pro", 7000000, 10, "Accessories", true),
  new Product(4, "Apple Watch", 12000000, 3, "Accessories", false),
  new Product(5, "MacBook Air", 32000000, 2, "Electronics", true),
  new Product(6, "Ốp lưng iPhone", 300000, 20, "Accessories", true),
];
//CAU3
const newProductList = products.map(item => {
  return {
    name: item.name,
    price: item.price
  }
})
console.log(newProductList);
//CAU4
const stockProduct=products.filter((item=>item.quantity>0))
console.log(stockProduct);
//CAU5
const filterProduct=products.some((item)=>item.price>30000000)
console.log(filterProduct);
//CAU6
const checkAllProduct=products.filter((item)=>item.category==="Accessories").every((item)=>item.isAvailable==true)
console.log(checkAllProduct);
//CAU7
const sumStockProduct=products.reduce((sum, p)=>{
    return sum+p.price*p.quantity
}, 0)
console.log(sumStockProduct);
//CAU8
for(let item of products){
    console.log(`Tên sản phẩm:${item.name}-Danh mục:${item.category}-Trạng thái:${item.isAvailable}`);
}
//CAU9
for (const key in products[0]) {
  console.log(key + ":", products[0][key]);
}
//CAU10
const listProductAvailable=products.filter((item)=>item.isAvailable && item.quantity>0).map(item=>item.name)
console.log(listProductAvailable);