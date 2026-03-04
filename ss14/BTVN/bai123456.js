// Dữ liệu ban đầu
const products = [
  { id: 1, name: "Bánh Chưng", price: 150000 },
  { id: 2, name: "Giò Lụa", price: 180000 },
  { id: 3, name: "Cành Đào", price: 500000 },
  { id: 4, name: "Mứt Tết", price: 120000 },
  { id: 5, name: "Bao Lì Xì", price: 25000 },
  { id: 6, name: "Dưa Hấu Tết", price: 80000 },
];
// bai1
let productList = document.getElementById("product-list");
products.forEach((p) => {
  const theDiv = `<div class="product"> ${p.name} - <span class="price">${p.price}</span> <button class="delete-btn">Xóa</button><button class="edit-price-btn">Sửa giá</button></div>`;
  productList.innerHTML += theDiv;
});
// bai2
let productForm = document.getElementById("product-form");

productForm.addEventListener("submit", (e) => {
  e.preventDefault();

  let productName = document.getElementById("product-name");
  let productPrice = document.getElementById("product-price");

  let newName = productName.value;
  let newPrice = productPrice.value;

  const newProduct = {
    id: products.length + 1,
    name: newName,
    price: newPrice,
  };

  products.push(newProduct);

  const item = `<li class="product-item"> ${newProduct.name} - <span class="price">${newProduct.price}</span> <button class="delete-btn">Xóa</button><button class="edit-price-btn">Sửa giá</button></li>`;
  productList.innerHTML += item;

  productName.value = "";
  productPrice.value = "";
});

// bai 3 4
productList.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-btn")) {
    let isConfirm = confirm("Bạn có chắc muốn xoá sản phẩm này không?");
    if (isConfirm) {
      e.target.parentElement.remove();
    }
  } else if (e.target.classList.contains("edit-price-btn")) {
    let upPrice = prompt("Hãy cập nhật giá mới:");
    if (upPrice !== null && upPrice !== "") {
      e.target.parentElement.querySelector(".price").innerText = upPrice;
    }
  }
});
// bai 5
const searchInput = document.getElementById("search-input");

searchInput.addEventListener("input", (e) => {
  let searchValue = e.target.value.toLowerCase();
  let allProducts = document.querySelectorAll(".product, .product-item");

  allProducts.forEach((item) => {
    let text = item.innerText.toLowerCase();

    if (text.includes(searchValue)) {
      item.style.display = "";
    } else {
      item.style.display = "none";
    }
  });
});
// bai6
const btnSortAsc = document.getElementById("sort-asc");
const btnSortDesc = document.getElementById("sort-desc");
function renderList(arr) {
  productList.innerHTML = "";

  arr.forEach((p) => {
    const item = `<li class="product-item"> 
      ${p.name} - <span class="price">${p.price}</span> 
      <button class="delete-btn">Xóa</button>
      <button class="edit-price-btn">Sửa giá</button>
    </li>`;
    productList.innerHTML += item;
  });
}

btnSortAsc.addEventListener("click", () => {
  products.sort((a, b) => a.price - b.price);

  renderList(products);
});

btnSortDesc.addEventListener("click", () => {
  products.sort((a, b) => b.price - a.price);

  renderList(products);
});
