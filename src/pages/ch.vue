<template>
  <div class="checkout-container">
    <!-- ซ้าย -->
    <div class="left-section">
      <h2>🛒 สินค้าที่คุณจะสั่งซื้อ</h2>

      <div class="product-summary">
        <img :src="product.image" alt="" class="product-img" />
        <div>
          <h3>{{ product.name }}</h3>
          <p>ขนาด: {{ product.size }}</p>
          <p>จำนวน: {{ product.qty }}</p>
          <p class="price">ราคารวม: ฿{{ totalPrice }}</p>
        </div>
      </div>

      <div class="shipping-time">
        <h3>เลือกเวลาจัดส่ง</h3>
        <select v-model="selectedShipping">
          <option value="1-2">ภายใน 1–2 วัน (ด่วน)</option>
          <option value="3-7">ภายใน 3–7 วัน (มาตรฐาน)</option>
        </select>
      </div>

      <div class="recommend-section">
        <h3>⭐ แนะนำพิเศษสำหรับคุณ</h3>
        <div class="recommend-list">
          <div
            v-for="item in recommended"
            :key="item.id"
            class="recommend-item"
          >
            <img :src="item.image" alt="" />
            <div>
              <p>{{ item.name }}</p>
              <p class="rec-price">฿{{ item.price }}</p>
              <button @click="addToWishlist(item)">+ เพิ่ม</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ขวา -->
    <div class="right-section">
      <h2>📦 ข้อมูลจัดส่ง</h2>
      
      <form @submit.prevent="placeOrder" class="checkout-form">
        <input v-model="form.name" placeholder="ชื่อ-นามสกุล" required />
        <input v-model="form.address" placeholder="ที่อยู่จัดส่ง" required />
        <input v-model="form.phone" placeholder="เบอร์โทร" required />

        <div class="summary">
          <h3>สรุปคำสั่งซื้อ</h3>
          <div class="summary-row">
            <span>ราคาสินค้า</span><span>฿{{ totalPrice }}</span>
          </div>
          <div class="summary-row">
            <span>ค่าจัดส่ง</span><span>฿{{ shippingCost }}</span>
          </div>
          <div class="summary-row">
            <span>ค่าบริการตรวจสอบสินค้า</span><span>ฟรี</span>
          </div>
          <div class="summary-total">
            <span>ยอดรวมสุทธิ</span><span>฿{{ grandTotal }}</span>
          </div>
        </div>

        <button type="submit" class="confirm-btn">
          💳 ชำระเงิน ฿{{ grandTotal }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { supabase } from "@/lib/supabase";

const route = useRoute();
const router = useRouter();

const product = {
  id: route.query.id,
  name: route.query.name,
  price: Number(route.query.price),
  size: route.query.size,
  qty: Number(route.query.qty),
  image: route.query.image,
};

const totalPrice = product.price * product.qty;
const shippingCost = 100;
const grandTotal = totalPrice + shippingCost;

const selectedShipping = ref("3-7");
const form = ref({ name: "", address: "", phone: "" });

// สินค้าแนะนำจำลอง
const recommended = ref([
  { id: 1, name: "Adidas Samba", price: 2990, image: "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/brand/ad.png" },
  { id: 2, name: "Nike Dunk Low", price: 3590, image: "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/brand/nike.png" },
]);

async function addToWishlist(item) {
  await supabase.from("wishlist").insert([{ product_id: item.id }]);
  alert(`เพิ่ม ${item.name} ไปยังรายการที่ถูกใจแล้ว ✅`);
}

async function placeOrder() {
  const { data: order, error } = await supabase
    .from("orders")
    .insert([
      {
        name: form.value.name,
        address: form.value.address,
        phone: form.value.phone,
        total_price: grandTotal,
        shipping_time: selectedShipping.value,
      },
    ])
    .select()
    .single();

  if (error) {
    alert("❌ เกิดข้อผิดพลาดในการบันทึกคำสั่งซื้อ");
    console.error(error);
    return;
  }

  await supabase.from("order_items").insert([
    {
      order_id: order.order_id,
      product_id: product.id,
      size: product.size,
      quantity: product.qty,
      price: product.price,
    },
  ]);

  alert("✅ ทำการสั่งซื้อสำเร็จ!");
  router.push("/");
}
</script>

<style scoped>
.checkout-container {
  display: flex;
  gap: 30px;
  max-width: 1100px;
  margin: 40px auto;
  background: white;
  padding: 20px;
  border-radius: 16px;
  box-shadow: 0 5px 20px rgba(0,0,0,0.1);
}
.left-section {
  flex: 2;
}
.right-section {
  flex: 1.3;
  border-left: 1px solid #eee;
  padding-left: 20px;
}
.product-summary {
  display: flex;
  gap: 15px;
  margin-bottom: 15px;
}
.product-img {
  width: 110px;
  height: 110px;
  border-radius: 12px;
  object-fit: cover;
}
.shipping-time {
  margin: 20px 0;
}
.shipping-time select {
  width: 100%;
  padding: 8px;
  border-radius: 8px;
  border: 1px solid #ccc;
}
.recommend-section {
  margin-top: 25px;
}
.recommend-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.recommend-item {
  display: flex;
  align-items: center;
  gap: 10px;
  border: 1px solid #eee;
  padding: 8px;
  border-radius: 10px;
}
.recommend-item img {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  object-fit: cover;
}
.rec-price {
  font-weight: bold;
  color: #333;
}
.checkout-form input {
  width: 100%;
  margin-bottom: 10px;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
}
.summary {
  margin-top: 20px;
  background: #f9f9f9;
  padding: 15px;
  border-radius: 10px;
}
.summary-row, .summary-total {
  display: flex;
  justify-content: space-between;
  margin-bottom: 5px;
}
.summary-total {
  font-weight: bold;
  border-top: 1px solid #ddd;
  padding-top: 8px;
}
.confirm-btn {
  width: 100%;
  background: #22c55e;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: bold;
  margin-top: 15px;
}
.confirm-btn:hover {
  background: #16a34a;
}
</style>
