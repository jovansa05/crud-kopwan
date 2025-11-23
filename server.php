<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST");
header("Access-Control-Allow-Headers: Content-Type");

// Konfigurasi database
$host = "localhost";
$username = "root";
$password = "";
$database = "crud_app";

// Membuat koneksi
$conn = new mysqli($host, $username, $password, $database);

// Cek koneksi
if ($conn->connect_error) {
    die(json_encode(["success" => false, "message" => "Koneksi database gagal: " . $conn->connect_error]));
}

// Membuat tabel jika belum ada
$createTableQuery = "
CREATE TABLE IF NOT EXISTS products (
    id INT(6) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";

if (!$conn->query($createTableQuery)) {
    die(json_encode(["success" => false, "message" => "Gagal membuat tabel: " . $conn->error]));
}

// Mendapatkan aksi dari parameter URL
$action = $_GET['action'] ?? '';

// Fungsi untuk mendapatkan semua produk
if ($action == 'read') {
    $id = $_GET['id'] ?? null;
    
    if ($id) {
        // Ambil satu produk berdasarkan ID
        $stmt = $conn->prepare("SELECT * FROM products WHERE id = ?");
        $stmt->bind_param("i", $id);
    } else {
        // Ambil semua produk
        $stmt = $conn->prepare("SELECT * FROM products ORDER BY id DESC");
    }
    
    $stmt->execute();
    $result = $stmt->get_result();
    
    $products = [];
    while ($row = $result->fetch_assoc()) {
        $products[] = $row;
    }
    
    echo json_encode($products);
    $stmt->close();
}

// Fungsi untuk membuat produk baru
elseif ($action == 'create') {
    $name = $_POST['name'] ?? '';
    $price = $_POST['price'] ?? 0;
    $description = $_POST['description'] ?? '';
    
    if (empty($name) || empty($price)) {
        echo json_encode(["success" => false, "message" => "Nama dan harga harus diisi"]);
        exit;
    }
    
    $stmt = $conn->prepare("INSERT INTO products (name, price, description) VALUES (?, ?, ?)");
    $stmt->bind_param("sds", $name, $price, $description);
    
    if ($stmt->execute()) {
        echo json_encode(["success" => true, "message" => "Produk berhasil ditambahkan"]);
    } else {
        echo json_encode(["success" => false, "message" => "Gagal menambahkan produk: " . $stmt->error]);
    }
    
    $stmt->close();
}

// Fungsi untuk memperbarui produk
elseif ($action == 'update') {
    $id = $_POST['id'] ?? '';
    $name = $_POST['name'] ?? '';
    $price = $_POST['price'] ?? 0;
    $description = $_POST['description'] ?? '';
    
    if (empty($id) || empty($name) || empty($price)) {
        echo json_encode(["success" => false, "message" => "ID, nama, dan harga harus diisi"]);
        exit;
    }
    
    $stmt = $conn->prepare("UPDATE products SET name = ?, price = ?, description = ? WHERE id = ?");
    $stmt->bind_param("sdsi", $name, $price, $description, $id);
    
    if ($stmt->execute()) {
        echo json_encode(["success" => true, "message" => "Produk berhasil diperbarui"]);
    } else {
        echo json_encode(["success" => false, "message" => "Gagal memperbarui produk: " . $stmt->error]);
    }
    
    $stmt->close();
}

// Fungsi untuk menghapus produk
elseif ($action == 'delete') {
    $id = $_POST['id'] ?? '';
    
    if (empty($id)) {
        echo json_encode(["success" => false, "message" => "ID harus diisi"]);
        exit;
    }
    
    $stmt = $conn->prepare("DELETE FROM products WHERE id = ?");
    $stmt->bind_param("i", $id);
    
    if ($stmt->execute()) {
        echo json_encode(["success" => true, "message" => "Produk berhasil dihapus"]);
    } else {
        echo json_encode(["success" => false, "message" => "Gagal menghapus produk: " . $stmt->error]);
    }
    
    $stmt->close();
}

// Tutup koneksi
$conn->close();
?>