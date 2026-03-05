console.log("Sleep Outside project ready!");

// Example: dynamically add a product
const productList = document.querySelector(".product-list");

const newProduct = document.createElement("div");
newProduct.className = "product-card";
newProduct.innerHTML = "<h2>Product 3</h2><p>Sample description</p>";
productList.appendChild(newProduct);