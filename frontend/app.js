
const API_BASE_URL = "http://localhost:8080/api/products";

// Mengambil elemen HTML
const productForm = document.getElementById("productForm");
const productTableBody = document.getElementById("productTableBody");
const alertBox = document.getElementById("alertBox");

// Menampilkan pesan berhasil atau gagal
function showAlert(message, type) {
    alertBox.textContent = message;
    alertBox.className = `alert alert-${type}`;
}

// 1. GET: Mengambil daftar produk dari backend
function loadProducts() {
    fetch(API_BASE_URL)
        .then(response => {
            if (!response.ok) {
                throw new Error(
                    `Gagal mengambil data. HTTP ${response.status}`
                );
            }

            return response.json();
        })
        .then(products => {
            // Kosongkan tabel sebelum menampilkan data terbaru
            productTableBody.innerHTML = "";

            // Periksa apakah database belum memiliki produk
            if (products.length === 0) {
                const row = document.createElement("tr");
                const cell = document.createElement("td");

                cell.colSpan = 3;
                cell.className = "text-center text-muted py-3";
                cell.textContent =
                    "Belum ada data produk di database.";

                row.appendChild(cell);
                productTableBody.appendChild(row);

                return;
            }

            // Tampilkan setiap produk ke tabel
            products.forEach(product => {
                const row = document.createElement("tr");

                const idCell = document.createElement("td");
                const strong = document.createElement("strong");

                strong.textContent = product.id;
                idCell.appendChild(strong);

                const nameCell = document.createElement("td");
                nameCell.textContent = product.name;

                const priceCell = document.createElement("td");
                priceCell.textContent =
                    "Rp " + Number(product.price).toLocaleString("id-ID");

                row.append(idCell, nameCell, priceCell);
                productTableBody.appendChild(row);
            });
        })
        .catch(error => {
            showAlert("Error: " + error.message, "danger");
        });
}

// 2. POST: Menambahkan produk baru
productForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const product = {
        id: document.getElementById("productId").value.trim(),
        name: document.getElementById("productName").value.trim(),
        price: Number(document.getElementById("productPrice").value)
    };

    // Validasi sederhana sebelum mengirim data
    if (!product.id || !product.name || product.price < 1000) {
        showAlert("Periksa kembali data produk Anda.", "danger");
        return;
    }

    fetch(API_BASE_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(product)
    })
        .then(response => {
            if (!response.ok) {
                throw new Error(
                    `Gagal menyimpan produk. HTTP ${response.status}`
                );
            }

            return response.json();
        })
        .then(() => {
            showAlert("Produk berhasil ditambahkan!", "success");

            // Kosongkan form
            productForm.reset();

            // Perbarui tabel
            loadProducts();
        })
        .catch(error => {
            showAlert("Error: " + error.message, "danger");
        });
});

// 3. Jalankan ketika halaman selesai dimuat
document.addEventListener("DOMContentLoaded", loadProducts);
