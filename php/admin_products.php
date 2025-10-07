<?php
include 'db_connect.php';

// Handle delete
if (isset($_GET['delete'])) {
    $id = $_GET['delete'];
    $conn->query("DELETE FROM products WHERE id=$id");
    header("Location: admin_products.php");
    exit;
}

// Handle add
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = $_POST['name'];
    $price = $_POST['price'];
    $desc = $_POST['description'];

    $conn->query("INSERT INTO products (name, description, price) VALUES ('$name','$desc','$price')");
    header("Location: admin_products.php");
    exit;
}

// Show products
echo "<h1>🍽️ Manage Products</h1>";
echo "<form method='POST'>
        <input type='text' name='name' placeholder='Product name' required>
        <input type='text' name='description' placeholder='Description'>
        <input type='number' step='0.01' name='price' placeholder='Price' required>
        <button type='submit'>Add Product</button>
      </form><br>";

$result = $conn->query("SELECT * FROM products");
if ($result->num_rows > 0) {
    echo "<table border='1' cellpadding='10'>
            <tr><th>ID</th><th>Name</th><th>Description</th><th>Price</th><th>Action</th></tr>";
    while ($row = $result->fetch_assoc()) {
        echo "<tr>
                <td>{$row['id']}</td>
                <td>{$row['name']}</td>
                <td>{$row['description']}</td>
                <td>RM {$row['price']}</td>
                <td><a href='?delete={$row['id']}'>Delete</a></td>
              </tr>";
    }
    echo "</table>";
} else {
    echo "No products found.";
}

$conn->close();
?>
