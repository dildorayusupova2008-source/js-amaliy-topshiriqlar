// FakeStore API билан ишлаш — Амалий топшириқ
// Талаба: Юсупова Дилдора Алишер қизи
// Туғилган санаси: 20.08.1998
// ===================================================

const API_URL = "https://fakestoreapi.com/products";
let currentEditId = null; // Таҳрирланаётган маҳсулот ID сини сақлаш учун

// 1. Маҳсулотларни API дан юклаб олиш ва экранга чиқариш
function getProducts() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            let productsDiv = document.getElementById("products");
            productsDiv.innerHTML = ""; // Эски маҳсулотларни тозалаш

            data.forEach(item => {
                productsDiv.innerHTML += `
                    <div class="col-md-3 mb-4">
                        <div class="card h-100 p-2 shadow-sm">
                            <img src="${item.image}" class="card-img-top" style="height: 200px; object-fit: contain;" onclick="viewProduct(${item.id})">
                            <div class="card-body d-flex flex-column justify-content-between">
                                <h6 class="card-title">${item.title.substring(0, 30)}...</h6>
                                <p class="card-text fw-bold text-success">${item.price} $</p>
                                <div class="d-flex gap-2">
                                    <button class="btn btn-warning btn-sm w-100" onclick="openEditModal(${item.id})">Edit</button>
                                    <button class="btn btn-danger btn-sm w-100" onclick="deleteProduct(${item.id})">Delete</button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            });
        });
}

// 2. Янги маҳсулот қўшиш (POST сўрови)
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
        price: parseFloat(priceInput),
        image: imageInput,
        category: "electronic",
        description: "Yangi qo'shilgan mahsulot"
    };

    fetch(API_URL, {
        method: "POST",
        body: JSON.stringify(newProduct),
        headers: { "Content-Type": "application/json" }
    })
    .then(res => res.json())
    .then(data => {
        alert("Mahsulot muvaffaqiyatli qo'shildi! ID: " + data.id);
        // Инпутларни тозалаш
        document.getElementById("title").value = "";
        document.getElementById("price").value = "";
        document.getElementById("image").value = "";
    });
}

// 3. Маҳсулот устига босганда батафсил маълумотни Модалда кўрсатиш
function viewProduct(id) {
    fetch(`${API_URL}/${id}`)
        .then(res => res.json())
        .then(item => {
            document.getElementById("infoImage").src = item.image;
            document.getElementById("infoTitle").innerText = item.title;
            document.getElementById("infoPrice").innerText = "Narxi: " + item.price + " $";
            document.getElementById("infoCategory").innerText = "Kategoriya: " + item.category;
            document.getElementById("infoDesc").innerText = item.description;

            // Bootstrap модални очиш
            let myModal = new bootstrap.Modal(document.getElementById('infoModal'));
            myModal.show();
        });
}

// 4. Маҳсулотни ўчириш (DELETE сўрови)
function deleteProduct(id) {
    if (confirm("Haqiqatan ham bu mahsulotni o'chirmoqchimisiz?")) {
        fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        })
        .then(res => res.json())
        .then(data => {
            alert("Mahsulot o'chirildi (API simulyatsiyasi)!");
        });
    }
}

// 5. Таҳрирлаш модални очиш ва эски маълумотларни жойлаш
function openEditModal(id) {
    currentEditId = id; // Қайси маҳсулот ўзгараётганини эслаб қолиш
    fetch(`${API_URL}/${id}`)
        .then(res => res.json())
        .then(item => {
            document.getElementById("editTitle").value = item.title;
            document.getElementById("editPrice").value = item.price;
            document.getElementById("editImage").value = item.image;

            let myModal = new bootstrap.Modal(document.getElementById('editModal'));
            myModal.show();
        });
}

// 6. Таҳрирланган маҳсулотни сақлаш (PUT сўрови)
function saveUpdate() {
    let updatedProduct = {
        title: document.getElementById("editTitle").value,
        price: parseFloat(document.getElementById("editPrice").value),
        image: document.getElementById("editImage").value
    };

    fetch(`${API_URL}/${currentEditId}`, {
        method: "PUT",
        body: JSON.stringify(updatedProduct),
        headers: { "Content-Type": "application/json" }
    })
    .then(res => res.json())
    .then(data => {
        alert("Mahsulot muvaffaqiyatli yangilandi!");
        // Модални ёпиш
        let editModalEl = document.getElementById('editModal');
        let modal = bootstrap.Modal.getInstance(editModalEl);
        modal.hide();
    });
}
