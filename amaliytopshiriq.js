// Лойиҳа: Онлайн Дўкон (FakeStore API)
// Талаба: Юсупова Дилдора Алишер қизи
// Туғилган санаси: 20.08.1998
// Вазифа: Амалий иш (JavaScript)
// ===================================================

const API = "https://fakestoreapi.com/products";
let products = [];
let currentId = null;

// 1. Маҳсулотларни API дан юклаб олиш
function getProducts() {
  fetch(API)
    .then(res => res.json())
    .then(data => {
      // Ҳамма турдаги маҳсулотлар чиқиши учун фильтрни олиб ташладик
      products = data;
      render();
    });
}

// 2. Маҳсулотларни экранга чиқариш
function render() {
  let productsDiv = document.getElementById("products");
  productsDiv.innerHTML = "";

  products.forEach(p => {
    productsDiv.innerHTML += `
      <div class="col-md-3 mb-4">
        <div class="card shadow-sm h-100 border-0 p-2">
          <img src="${p.image}" class="card-img-top" style="height: 180px; object-fit: contain;">
          <div class="card-body text-center d-flex flex-column justify-content-between">
            <h6 class="fw-bold">${p.title.substring(0, 30)}...</h6>
            <p class="text-success fw-bold fs-5">$${p.price}</p>
            <div>
              <div class="d-flex gap-2 mb-2">
                 <button class="btn btn-outline-primary btn-sm flex-fill" onclick="openInfo(${p.id})">Batafsil</button>
                 <button class="btn btn-outline-warning btn-sm flex-fill" onclick="openEdit(${p.id})">Edit</button>
              </div>
              <button class="btn btn-danger btn-sm w-100" onclick="deleteProduct(${p.id})">O'chirish</button>
            </div>
          </div>
        </div>
      </div>
    `;
  });
}

// 3. Янги маҳсулот қўшиш
function addProduct() {
  let titleInput = document.getElementById("title").value;
  let priceInput = document.getElementById("price").value;
  let imageInput = document.getElementById("image").value;

  if (titleInput == "" || priceInput == "" || imageInput == "") {
    alert("Iltimos, hamma joylarni to'ldiring!");
    return;
  }

  let newProduct = {
    title: titleInput,
    price: priceInput,
    image: imageInput,
    category: "general"
  };

  fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newProduct)
  })
    .then(res => res.json())
    .then(data => {
      alert("Yangi mahsulot muvaffaqiyatli qo'shildi!");
      products.unshift(data); 
      render();

      // Инпутларни тозалаш
      document.getElementById("title").value = "";
      document.getElementById("price").value = "";
      document.getElementById("image").value = "";
    });
}

// 4. Батафсил маълумотни модалда кўриш
function openInfo(id) {
  fetch(`${API}/${id}`)
    .then(res => res.json())
    .then(data => {
      document.getElementById("infoImage").src = data.image;
      document.getElementById("infoTitle").innerText = data.title;
      document.getElementById("infoPrice").innerText = "Narxi: $" + data.price;
      document.getElementById("infoDesc").innerText = data.description;
      
      let infoModal = new bootstrap.Modal(document.getElementById("infoModal"));
      infoModal.show();
    });
}

// 5. Таҳрирлаш ойнасини очиш
function openEdit(id) {
  currentId = id;
  fetch(`${API}/${id}`)
    .then(res => res.json())
    .then(data => {
      document.getElementById("editTitle").value = data.title;
      document.getElementById("editPrice").value = data.price;
      document.getElementById("editImage").value = data.image;
      
      let editModal = new bootstrap.Modal(document.getElementById("editModal"));
      editModal.show();
    });
}

// 6. Ўзгаришларни сақлаш
function saveUpdate() {
  let updated = {
    title: document.getElementById("editTitle").value,
    price: document.getElementById("editPrice").value,
    image: document.getElementById("editImage").value
  };

  fetch(`${API}/${currentId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updated)
  })
    .then(() => {
      alert("Ma'lumotlar yangilandi!");
      let index = products.findIndex(p => p.id === currentId);
      products[index] = { ...products[index], ...updated };
      render();
      
      location.reload();
    });
}

// 7. Маҳсулотни ўчириш
function deleteProduct(id) {
  if (confirm("Haqiqatan ham o'chirmoqchimisiz?")) {
    fetch(`${API}/${id}`, { method: "DELETE" })
      .then(() => {
        alert("Mahsulot o'chirildi!");
        products = products.filter(p => p.id !== id);
        render();
      });
  }
}
