var listProduct = [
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
function getFinalPrice(product) {
    if (product.discount) {
        return product.price * (1 - product.discount / 100);
    }
    return product.price;
}
function printProductInfo(product) {
    var finalPrice = getFinalPrice(product);
    console.log("S\u1EA3n ph\u1EA9m: ".concat(product.name, " - Danh m\u1EE5c: ").concat(product.category.name, "\n") +
        "Gi\u00E1 g\u1ED1c: ".concat(product.price.toLocaleString(), "\u0111") +
        (product.discount ? " - Gi\u1EA3m gi\u00E1: ".concat(product.discount, "%") : "") +
        "\nGi\u00E1 sau gi\u1EA3m: ".concat(finalPrice.toLocaleString(), "\u0111\n"));
}
listProduct.forEach(printProductInfo);
