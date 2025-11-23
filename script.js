document.addEventListener('DOMContentLoaded', function() {
    const productForm = document.getElementById('product-form');
    const productIdInput = document.getElementById('product-id');
    const nameInput = document.getElementById('name');
    const priceInput = document.getElementById('price');
    const descriptionInput = document.getElementById('description');
    const submitBtn = document.getElementById('submit-btn');
    const cancelBtn = document.getElementById('cancel-btn');
    const productList = document.getElementById('product-list');
    const formTitle = document.getElementById('form-title');

    // Muat data produk saat halaman dimuat
    loadProducts();

    // Event listener untuk form submit
    productForm.addEventListener('submit', function(e) {
        e.preventDefault();
        saveProduct();
    });

    // Event listener untuk tombol batal
    cancelBtn.addEventListener('click', function() {
        resetForm();
    });

    // Fungsi untuk memuat semua produk
    function loadProducts() {
        fetch('server.php?action=read')
            .then(response => response.json())
            .then(data => {
                displayProducts(data);
            })
            .catch(error => console.error('Error:', error));
    }

    // Fungsi untuk menampilkan produk di tabel
    function displayProducts(products) {
        productList.innerHTML = '';
        
        if (products.length === 0) {
            productList.innerHTML = '<tr><td colspan="5" style="text-align: center;">Tidak ada data produk</td></tr>';
            return;
        }
        
        products.forEach(product => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>${formatCurrency(product.price)}</td>
                <td>${product.description || '-'}</td>
                <td>
                    <button class="btn-edit" onclick="editProduct(${product.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteProduct(${product.id})">Hapus</button>
                </td>
            `;
            productList.appendChild(row);
        });
    }

    // Fungsi untuk menyimpan produk (create atau update)
    function saveProduct() {
        const id = productIdInput.value;
        const name = nameInput.value;
        const price = priceInput.value;
        const description = descriptionInput.value;
        
        const formData = new FormData();
        formData.append('name', name);
        formData.append('price', price);
        formData.append('description', description);
        
        let url = 'server.php?action=create';
        
        if (id) {
            formData.append('id', id);
            url = 'server.php?action=update';
        }
        
        fetch(url, {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                resetForm();
                loadProducts();
                alert(id ? 'Produk berhasil diperbarui!' : 'Produk berhasil ditambahkan!');
            } else {
                alert('Terjadi kesalahan: ' + data.message);
            }
        })
        .catch(error => console.error('Error:', error));
    }

    // Fungsi untuk mengedit produk
    window.editProduct = function(id) {
        fetch(`server.php?action=read&id=${id}`)
            .then(response => response.json())
            .then(data => {
                if (data.length > 0) {
                    const product = data[0];
                    productIdInput.value = product.id;
                    nameInput.value = product.name;
                    priceInput.value = product.price;
                    descriptionInput.value = product.description || '';
                    
                    formTitle.textContent = 'Edit Produk';
                    submitBtn.textContent = 'Perbarui';
                    cancelBtn.style.display = 'inline-block';
                    
                    // Scroll ke form
                    document.querySelector('.form-container').scrollIntoView({ behavior: 'smooth' });
                }
            })
            .catch(error => console.error('Error:', error));
    };

    // Fungsi untuk menghapus produk
    window.deleteProduct = function(id) {
        if (confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
            const formData = new FormData();
            formData.append('id', id);
            
            fetch('server.php?action=delete', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    loadProducts();
                    alert('Produk berhasil dihapus!');
                } else {
                    alert('Terjadi kesalahan: ' + data.message);
                }
            })
            .catch(error => console.error('Error:', error));
        }
    };

    // Fungsi untuk mereset form
    function resetForm() {
        productForm.reset();
        productIdInput.value = '';
        formTitle.textContent = 'Tambah Produk Baru';
        submitBtn.textContent = 'Simpan';
        cancelBtn.style.display = 'none';
    }

    // Fungsi untuk memformat mata uang
    function formatCurrency(amount) {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(amount);
    }
});