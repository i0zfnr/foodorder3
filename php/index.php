<?php
include 'db_connect.php';

// Fetch featured products from database
$result = $conn->query("SELECT * FROM products WHERE featured = 1 LIMIT 6");

// If no featured products, get all products
if ($result->num_rows == 0) {
    $result = $conn->query("SELECT * FROM products LIMIT 6");
}

$products = [];
while ($row = $result->fetch_assoc()) {
    $products[] = $row;
}

$conn->close();
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>FoodExpress - Food Delivery</title>
  <link rel="stylesheet" href="style.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>
<body>
  <!-- Header -->
  <header class="header">
    <div class="header-content">
      <div class="logo">
        <span class="logo-icon">🍔</span>
        <span>FoodExpress</span>
      </div>
      <a href="cart.php" class="cart-icon">
        <i class="fas fa-shopping-cart"></i>
        Cart (<span id="cart-count">0</span>)
        <span class="cart-badge" id="cart-badge">0</span>
      </a>
    </div>
  </header>

  <!-- Hero Banner -->
  <section class="hero-banner">
    <div class="hero-content">
      <h2>Delicious Food Delivered Fast</h2>
      <p>Order your favorite meals from the best restaurants</p>
    </div>
  </section>

  <!-- Search Bar -->
  <section class="search-container">
    <div class="search-bar">
      <i class="fas fa-search search-icon"></i>
      <input type="text" id="search-input" placeholder="Search for restaurants or dishes...">
      <button type="button" id="search-btn" class="search-btn">
        <i class="fas fa-search"></i>
      </button>
    </div>
  </section>

  <!-- Food Categories -->
  <section class="categories">
    <h3>Popular Categories</h3>
    <div class="category-list">
      <div class="category-item" data-category="burgers">
        <div class="category-icon">🍔</div>
        <span>Burgers</span>
      </div>
      <div class="category-item" data-category="pizza">
        <div class="category-icon">🍕</div>
        <span>Pizza</span>
      </div>
      <div class="category-item" data-category="asian">
        <div class="category-icon">🍜</div>
        <span>Asian</span>
      </div>
      <div class="category-item" data-category="cafe">
        <div class="category-icon">☕</div>
        <span>Cafe</span>
      </div>
      <div class="category-item" data-category="desserts">
        <div class="category-icon">🍦</div>
        <span>Desserts</span>
      </div>
      <div class="category-item" data-category="healthy">
        <div class="category-icon">🥗</div>
        <span>Healthy</span>
      </div>
    </div>
  </section>

  <!-- Featured Products -->
  <section class="products-container">
    <h3>Featured Items</h3>
    <div class="products-grid" id="products-grid">
      <?php if (count($products) > 0): ?>
        <?php foreach ($products as $product): ?>
          <div class="product-card" data-category="<?= htmlspecialchars($product['category']) ?>">
            <img src="<?= htmlspecialchars($product['image_url'] ?: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80') ?>" 
                 alt="<?= htmlspecialchars($product['name']) ?>" class="product-image">
            <div class="product-info">
              <h4><?= htmlspecialchars($product['name']) ?></h4>
              <p class="product-description"><?= htmlspecialchars($product['description']) ?></p>
              <div class="product-price">RM <?= number_format($product['price'], 2) ?></div>
              <button class="add-to-cart" 
                      data-id="<?= $product['id'] ?>"
                      data-name="<?= htmlspecialchars($product['name']) ?>" 
                      data-price="<?= $product['price'] ?>"
                      data-image="<?= htmlspecialchars($product['image_url']) ?>">
                <i class="fas fa-plus"></i> Add to Cart
              </button>
            </div>
          </div>
        <?php endforeach; ?>
      <?php else: ?>
        <div class="no-products">
          <p>No products available at the moment. Please check back later.</p>
        </div>
      <?php endif; ?>
    </div>
  </section>

  <!-- Footer -->
  <footer class="footer">
    <div class="footer-container">
      <!-- Brand Section -->
      <div class="footer-brand">
        <h2>FoodExpress</h2>
        <p>Delicious food delivered to your doorstep. Order from the best restaurants in town and enjoy quick delivery right to your home or office.</p>
        
        <!-- Contact Info Box -->
        <div class="contact-info">
          <div class="contact-item">
            <span class="contact-icon">📍</span>
            <span>123 Food Street, City, State 12345</span>
          </div>
          <div class="contact-item">
            <span class="contact-icon">📞</span>
            <span>+1 234 567 890</span>
          </div>
          <div class="contact-item">
            <span class="contact-icon">📧</span>
            <span>info@foodexpress.com</span>
          </div>
        </div>
      </div>

      <!-- Quick Links Section -->
      <div class="quick-links">
        <div class="links-column">
          <h3>Quick Links</h3>
          <ul class="footer-links">
            <li><a href="index.php"><span class="link-icon">🏠</span> Home</a></li>
            <li><a href="menu.php"><span class="link-icon">📋</span> Menu</a></li>
            <li><a href="offers.php"><span class="link-icon">🎁</span> Offers</a></li>
            <li><a href="about.php"><span class="link-icon">👥</span> About Us</a></li>
            <li><a href="contact.php"><span class="link-icon">📞</span> Contact</a></li>
          </ul>
        </div>

        <div class="links-column">
          <h3>Categories</h3>
          <ul class="footer-links">
            <li><a href="index.php?category=burgers"><span class="link-icon">🍔</span> Burgers</a></li>
            <li><a href="index.php?category=pizza"><span class="link-icon">🍕</span> Pizza</a></li>
            <li><a href="index.php?category=asian"><span class="link-icon">🍜</span> Asian Food</a></li>
            <li><a href="index.php?category=desserts"><span class="link-icon">🍦</span> Desserts</a></li>
            <li><a href="index.php?category=beverages"><span class="link-icon">☕</span> Beverages</a></li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Newsletter Section -->
    <div class="footer-container">
      <div class="newsletter">
        <h3>Subscribe to Our Newsletter</h3>
        <form class="newsletter-form" method="POST" action="subscribe.php">
          <input type="email" name="email" class="newsletter-input" placeholder="Enter your email address" required>
          <button type="submit" class="newsletter-btn">Subscribe</button>
        </form>
      </div>
    </div>

    <!-- Social Media Links -->
    <div class="footer-container">
      <div class="social-links">
        <a href="#" class="social-link" title="Facebook"><i class="fab fa-facebook"></i></a>
        <a href="#" class="social-link" title="Instagram"><i class="fab fa-instagram"></i></a>
        <a href="#" class="social-link" title="Twitter"><i class="fab fa-twitter"></i></a>
        <a href="#" class="social-link" title="YouTube"><i class="fab fa-youtube"></i></a>
      </div>
    </div>

    <!-- Copyright Section -->
    <div class="footer-bottom">
      <p>&copy; 2023 FoodExpress. All rights reserved. | Designed with ❤️ for food lovers</p>
    </div>
  </footer>

  <script src="script.js"></script>
</body>
</html>