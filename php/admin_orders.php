<?php
include 'db_connect.php';

echo "<h1>📦 Orders</h1>";
$sql = "SELECT * FROM orders ORDER BY order_date DESC";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    while ($order = $result->fetch_assoc()) {
        echo "<div style='border:1px solid #ccc; padding:10px; margin:10px;'>";
        echo "<h3>Order #{$order['id']} - {$order['customer_name']} ({$order['phone']})</h3>";
        echo "<p>Address: {$order['address']}</p>";
        echo "<p>Date: {$order['order_date']}</p>";

        // Get items
        $orderId = $order['id'];
        $items = $conn->query("SELECT * FROM order_items WHERE order_id=$orderId");

        echo "<ul>";
        while ($item = $items->fetch_assoc()) {
            echo "<li>{$item['product_name']} - RM {$item['price']}</li>";
        }
        echo "</ul>";

        echo "</div>";
    }
} else {
    echo "No orders found.";
}

$conn->close();
?>
