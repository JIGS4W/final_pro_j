<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="footer-section">
        <h3>SHOP BY BRAND</h3>
        <ul>
          <li v-for="b in brands" :key="b"><a href="#">{{ b }}</a></li>
        </ul>
      </div>
      <div class="footer-section">
        <h3>SHOP BY CATEGORY</h3>
        <ul>
          <li><a href="#">New Arrivals</a></li>
          <li><a href="#">Preorder</a></li>
          <li><a href="#">Best Sellers</a></li>
          <li><a href="#">Sale</a></li>
          <li><a href="#">Men's Shoes</a></li>
          <li><a href="#">Women's Shoes</a></li>
        </ul>
      </div>
      <div class="footer-section">
        <h3>CUSTOMER SUPPORT</h3>
        <ul>
          <li><a href="#">How to Order</a></li>
          <li><a href="#">Payment Methods</a></li>
          <li><a href="#">Shipping & Tracking</a></li>
          <li><a href="#">Returns & Refunds</a></li>
          <li><a href="#">Contact Us</a></li>
        </ul>
      </div>
      <div class="footer-section">
        <h3>ABOUT FITSU SHOP</h3>
        <ul>
          <li><a href="#">About Us</a></li>
          <li><a href="#">FAQ</a></li>
          <li><a href="#">Terms & Conditions</a></li>
          <li><a href="#">Privacy Policy</a></li>
        </ul>
        <div class="social-media">
          <p>Follow us:</p>
          <a href="#">Facebook</a> | <a href="#">Instagram</a> |
          <a href="#">TikTok</a> | <a href="#">Line OA</a>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2024 Fitsu Shop. All Rights Reserved.</p>
    </div>
  </footer>
</template>

<script>
export default {
  data() {
    return {
      brands: ["Nike", "Adidas", "Puma", "New Balance", "Converse", "Vans"],
    };
  },
};
</script>

<style scoped>
.footer {
  background-color: #111; /* พื้นหลังสีดำ */
  color: #fff;
  margin-top: 50px;
  /* padding: 6rem 1rem 2rem; padding-top 6rem ทำให้พื้นที่ว่างมากขึ้น */
}
</style>
