<?php
include 'db_connect.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $email = $_POST['email'];
    
    // Basic validation
    if (filter_var($email, FILTER_VALIDATE_EMAIL)) {
        // Insert into database
        $stmt = $conn->prepare("INSERT INTO subscribers (email, subscribed_at) VALUES (?, NOW())");
        $stmt->bind_param("s", $email);
        
        if ($stmt->execute()) {
            echo "<script>alert('Thank you for subscribing!'); window.location.href='index.php';</script>";
        } else {
            echo "<script>alert('Subscription failed. Please try again.'); window.location.href='index.php';</script>";
        }
        
        $stmt->close();
    } else {
        echo "<script>alert('Please enter a valid email address.'); window.location.href='index.php';</script>";
    }
}

$conn->close();
?>