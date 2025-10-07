<?php
include 'db_connect.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = $_POST["name"];
    $phone = $_POST["phone"];
    $address = $_POST["address"];
    $cart = json_decode($_POST["cart"], true);

    // Save order
    $sql = "INSERT INTO orders (customer_name, phone, address) VALUES ('$name','$phone','$address')";
    if ($conn->query($sql) === TRUE) {
        $order_id = $conn->insert_id;

        // Save items
        foreach ($cart as $item) {
            $product = $item['name'];
            $price = $item['price'];
            $conn->query("INSERT INTO order_items (order_id, product_name, price) VALUES ('$order_id', '$product', '$price')");
        }

        echo "<h1>Order placed successfully!</h1>";
        echo "<p>Thank you, $name. We will deliver to $address soon.</p>";
        echo "<a href='index.html'>Back to Home</a>";

        // Clear cart after order
        echo "<script>localStorage.removeItem('cart');</script>";
    } else {
        echo "Error: " . $conn->error;
    }
}
$conn->close();
?>
