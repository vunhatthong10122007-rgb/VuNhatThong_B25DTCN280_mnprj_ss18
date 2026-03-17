const form = document.querySelector("#product-form");
const tbody = document.querySelector("#product-tbody");

let products = [];
let currentPage = 1;
const perPage = 5;

const initData = () => {
  const rows = document.querySelectorAll("#product-tbody tr");

  rows.forEach((row) => {
    const tds = row.querySelectorAll("td");

    products.push({
      code: tds[1].innerText.trim(),
      name: tds[2].innerText.trim(),
      price: Number(tds[3].innerText.trim()),
    });
  });
};

initData();

const formatPrice = (price) => {
  return price.toLocaleString("vi-VN") + " đ";
};

const validate = (code, name, price) => {
  if (!code) {
    alert("Mã sản phẩm không được để trống!");
    return false;
  }

  if (products.some((p) => p.code === code)) {
    alert("Mã sản phẩm đã tồn tại!");
    return false;
  }

  if (!name) {
    alert("Tên sản phẩm không được để trống!");
    return false;
  }

  if (name.length < 3) {
    alert("Tên sản phẩm phải có ít nhất 3 ký tự!");
    return false;
  }

  if (!price) {
    alert("Giá sản phẩm không được để trống!");
    return false;
  }

  if (isNaN(price) || price <= 0 || price < 1000) {
    alert("Giá sản phẩm phải là số dương và tối thiểu 1,000 đ!");
    return false;
  }

  return true;
};

const getCurrentPageData = () => {
  const start = (currentPage - 1) * perPage;
  const end = start + perPage;
  return products.slice(start, end);
};

const renderTable = () => {
  tbody.innerHTML = "";

  const data = getCurrentPageData();

  if (data.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5">
          <div class="empty-state">
            <p>Chưa có sản phẩm nào</p>
          </div>
        </td>
      </tr>
    `;
    return;
  }

  data.forEach((p, index) => {
    const realIndex = (currentPage - 1) * perPage + index;

    tbody.innerHTML += `
      <tr>
        <td>${realIndex + 1}</td>
        <td>${p.code}</td>
        <td>${p.name}</td>
        <td>${formatPrice(p.price)}</td>
        <td>
          <div class="action-buttons">
            <button class="btn-edit" onclick="editProduct(${realIndex})">Sửa</button>
            <button class="btn-delete" onclick="deleteProduct(${realIndex})">Xóa</button>
          </div>
        </td>
      </tr>
    `;
  });
};

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const code = document.querySelector("#product-code").value.trim();
  const name = document.querySelector("#product-name").value.trim();
  const price = Number(document.querySelector("#product-price").value.trim());

  if (!validate(code, name, price)) return;

  products.push({ code, name, price });

  alert("Thêm sản phẩm thành công!");

  form.reset();
  renderTable();
});

const deleteProduct = (index) => {
  if (confirm("Bạn có chắc muốn xóa?")) {
    products.splice(index, 1);

    if ((currentPage - 1) * perPage >= products.length) {
      currentPage--;
      if (currentPage < 1) currentPage = 1;
    }

    renderTable();
  }
};

const editProduct = (index) => {
  const newName = prompt("Nhập tên mới:", products[index].name);
  const newPrice = Number(prompt("Nhập giá mới:", products[index].price));

  if (!newName) {
    alert("Tên sản phẩm không được để trống!");
    return;
  }

  if (newName.length < 3) {
    alert("Tên sản phẩm phải có ít nhất 3 ký tự!");
    return;
  }

  if (!newPrice || isNaN(newPrice) || newPrice < 1000) {
    alert("Giá sản phẩm phải là số dương và tối thiểu 1,000 đ!");
    return;
  }

  products[index].name = newName;
  products[index].price = newPrice;

  renderTable();
};

renderTable();
