
type Product = {
  id: string;
  name: string;
  price: number;
  category: {
    id: string;
    name: string;
  };
  discount?: number; 
};
const listProduct: Product[] = [
  {
    id: "P001",
    name: "Laptop Dell",
    price: 20000000,
    category: {
      id: "C001",
      name: "Thiết bị điện tử",
    },
    discount: 10,
  },
  {
    id: "P002",
    name: "Bàn học sinh",
    price: 1500000,
    category: {
      id: "C002",
      name: "Nội thất",
    },
  },
  {
    id: "P003",
    name: "Chuột Logitech",
    price: 800000,
    category: {
      id: "C001",
      name: "Thiết bị điện tử",
    },
    discount: 5,
  },
];
function getFinalPrice(product: Product): number {
  if (product.discount) {
    return product.price * (1 - product.discount / 100);
  }
  return product.price;
}
function printProductInfo(product: Product): void {
  const finalPrice = getFinalPrice(product);
  console.log(
    `Sản phẩm: ${product.name} - Danh mục: ${product.category.name}\n` +
    `Giá gốc: ${product.price.toLocaleString()}đ` +
    (product.discount ? ` - Giảm giá: ${product.discount}%` : "") +
    `\nGiá sau giảm: ${finalPrice.toLocaleString()}đ\n`
  );
}
listProduct.forEach(printProductInfo);
